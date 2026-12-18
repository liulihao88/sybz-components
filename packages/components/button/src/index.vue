<template>
  <s-tooltip
    v-if="mergedProps.content"
    :content="mergedProps.content"
    :dangerouslyUseHTMLString="htmlStringEnabled"
    :show-slot="false"
    v-bind="mergedProps.tooltipAttrs"
  >
    <template #trigger>
      <ButtonNode />
    </template>
  </s-tooltip>
  <ButtonNode v-else />
</template>

<script setup lang="ts">
import vCopy from '@/directives/copy'
import type { SybzComponentTheme } from '../../../types/component-props'
import {
  computed,
  getCurrentInstance,
  h as renderComponent,
  mergeProps,
  onBeforeUnmount,
  ref,
  useAttrs,
  useSlots,
  watch,
  withDirectives,
} from 'vue'
import { ElButton, buttonProps as elementButtonProps } from 'element-plus'
import { processWidth } from '@sybz-components/utils'
import { resolveIconValue } from '@/components/utils/icon'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'

defineOptions({
  name: 'SButton',
  inheritAttrs: false,
})

interface SButtonSelfProps {
  /** 悬停显示复制图标；true 复制文字，字符串指定内容，默认 false */
  copy?: boolean | string
  href?: string
  target?: '_blank' | '_parent' | '_self' | '_top'
  /** 首次点击立即触发，time 毫秒内忽略重复点击；默认 0，不启用节流 */
  time?: number
  content?: string
  tooltipAttrs?: Record<string, any>
  dangerouslyUseHTMLString?: boolean
  theme?: SybzComponentTheme
  variant?: '' | 'outline' | 'gradient'
  /** 按钮尺寸，默认 default；常规按钮高度依次为 20 / 24 / 32 / 40px */
  size?: 'mini' | 'small' | 'default' | 'large'
  round?: boolean
  /** 文字按钮是否常显背景；字符串兼容背景色简写，默认 false */
  bg?: boolean | string
  /** 自定义按钮颜色，自动计算交互色；文字色请使用 c */
  color?: string
  /** 配合 color 计算深色交互色，不切换页面主题，默认 false */
  dark?: boolean
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  hoverAnimation?: boolean
  ghost?: boolean
  iconPlacement?: 'start' | 'end'
}

const props = withDefaults(defineProps<SButtonSelfProps>(), {
  href: '',
  target: '_self',
  time: 0,
  content: '',
  tooltipAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  theme: 'default',
  variant: '',
  size: undefined,
  round: undefined,
  bg: false,
  color: '',
  dark: false,
  width: '',
  height: '',
  hoverAnimation: false,
  ghost: false,
  iconPlacement: 'start',
})

const attrs = useAttrs()
const slots = useSlots()
// Tooltip 的触发按钮位于插槽内，需要显式继承调用方的 scoped CSS 标记。
const instance = getCurrentInstance()
const callerScopeId = instance?.vnode.scopeId
const ownScopeId = (instance?.type as { __scopeId?: string } | undefined)?.__scopeId
const mergedProps = useGlobalComponentConfig('button', props)
const { style } = useStyleProps()
const htmlStringEnabled = computed(() => Boolean(mergedProps.value.dangerouslyUseHTMLString))

const emits = defineEmits<{
  click: [evt: MouseEvent]
}>()

const lastClickTime = ref<number | null>(null)
const loading = ref(false)
let throttleTimer: ReturnType<typeof setTimeout> | undefined

const resetThrottle = () => {
  clearTimeout(throttleTimer)
  throttleTimer = undefined
  lastClickTime.value = null
  loading.value = false
}
watch(() => mergedProps.value.time, resetThrottle)
onBeforeUnmount(resetThrottle)

const isButtonFlag = (value: unknown) => value === '' || Boolean(value)

const buttonAttrs = computed<Record<string, any>>(() => {
  const normalizedAttrs = {
    ...Object.fromEntries(
      Object.keys(elementButtonProps)
        .filter((key) => key in mergedProps.value)
        .map((key) => [key, mergedProps.value[key]]),
    ),
    ...attrs,
  }
  const isMini = mergedProps.value.size === 'mini'
  if (callerScopeId) normalizedAttrs[callerScopeId] = ''
  if (ownScopeId) normalizedAttrs[ownScopeId] = ''
  const buttonHeight = processWidth(mergedProps.value.height, true)

  if ('icon' in normalizedAttrs) {
    normalizedAttrs.icon = resolveIconValue(normalizedAttrs.icon)
  }

  if ('loadingIcon' in normalizedAttrs) {
    normalizedAttrs.loadingIcon = resolveIconValue(normalizedAttrs.loadingIcon)
  }

  if ('loading-icon' in normalizedAttrs) {
    normalizedAttrs['loading-icon'] = resolveIconValue(normalizedAttrs['loading-icon'])
  }

  return {
    ...normalizedAttrs,
    loading: normalizedAttrs.loading ?? loading.value,
    size: isMini ? 'small' : mergedProps.value.size || undefined,
    round: mergedProps.value.round,
    bg: mergedProps.value.bg === true,
    // 默认仍渲染成普通 button，href 只负责点击跳转。
    role: normalizedAttrs.role ?? (mergedProps.value.href ? 'link' : undefined),
    style: [
      {
        ...processWidth(mergedProps.value.width),
        height: buttonHeight,
        minHeight: buttonHeight,
        '--el-button-size': buttonHeight || undefined,
        background: typeof mergedProps.value.bg === 'string' ? mergedProps.value.bg : undefined,
        '--s-button-focus-color': mergedProps.value.color || undefined,
        ...(mergedProps.value.ghost &&
        mergedProps.value.color &&
        !isButtonFlag(normalizedAttrs.link) &&
        !isButtonFlag(normalizedAttrs.text)
          ? {
              '--el-button-bg-color': 'transparent',
              '--el-button-hover-bg-color': 'transparent',
              '--el-button-active-bg-color': 'transparent',
              '--el-button-border-color': mergedProps.value.color,
              '--el-button-hover-border-color': mergedProps.value.color,
              '--el-button-active-border-color': mergedProps.value.color,
              '--el-button-text-color': mergedProps.value.color,
              '--el-button-hover-text-color': mergedProps.value.color,
              '--el-button-active-text-color': mergedProps.value.color,
            }
          : {}),
        ...(isMini
          ? {
              '--el-button-size': buttonHeight || '20px',
              height: buttonHeight || '20px',
              minHeight: buttonHeight || '20px',
              padding: '2px',
              fontSize: '12px',
              lineHeight: '1',
            }
          : {}),
      },
      normalizedAttrs.style,
      style.value,
    ],
  }
})

const buttonClass = computed(() => {
  const native = buttonAttrs.value
  const variant =
    [native.link, native.text, native.plain, native.dashed].some(isButtonFlag) ||
    native.color ||
    mergedProps.value.ghost
      ? ''
      : mergedProps.value.variant
  return {
    's-button': true,
    's-button--theme': mergedProps.value.theme !== 'default',
    's-button--hover-animation': mergedProps.value.hoverAnimation,
    's-button--mini': mergedProps.value.size === 'mini',
    's-button--ghost': mergedProps.value.ghost && !isButtonFlag(native.link) && !isButtonFlag(native.text),
    's-button--icon-end': mergedProps.value.iconPlacement === 'end',
    's-button--chenghua': mergedProps.value.theme === 'chenghua',
    's-button--chenghua-outline': mergedProps.value.theme === 'chenghua' && variant === 'outline',
    's-button--chenghua-gradient': mergedProps.value.theme === 'chenghua' && variant === 'gradient',
    's-button--shijingshan': mergedProps.value.theme === 'shijingshan',
    's-button--sybz': mergedProps.value.theme === 'sybz',
    's-button--shijingshan-outline': mergedProps.value.theme === 'shijingshan' && variant === 'outline',
    's-button--sybz-outline': mergedProps.value.theme === 'sybz' && variant === 'outline',
    's-button--shijingshan-gradient': mergedProps.value.theme === 'shijingshan' && variant === 'gradient',
    's-button--sybz-gradient': mergedProps.value.theme === 'sybz' && variant === 'gradient',
  }
})

function navigateHref(evt: MouseEvent) {
  const href = mergedProps.value.href
  if (!href || evt.defaultPrevented) return

  const target = mergedProps.value.target || '_self'
  if (target === '_blank' || evt.ctrlKey || evt.metaKey) {
    window.open(href, '_blank', 'noopener,noreferrer')
    return
  }

  if (target === '_self') {
    window.location.href = href
    return
  }

  window.open(href, target)
}

const handleClick = (evt: MouseEvent) => {
  const delay = Number.isFinite(mergedProps.value.time) ? Math.max(0, mergedProps.value.time) : 0
  const now = Date.now()
  if (delay > 0) {
    if (lastClickTime.value !== null && now - lastClickTime.value < delay) {
      evt.preventDefault()
      return
    }
    lastClickTime.value = now
    loading.value = true
    clearTimeout(throttleTimer)
    throttleTimer = setTimeout(() => {
      loading.value = false
      throttleTimer = undefined
    }, delay)
  }
  emits('click', evt)
  navigateHref(evt)
}

// 直接转交插槽函数，保留 Element Plus 对默认文字和 icon / loading 插槽的判断。
const ButtonNode = () =>
  withDirectives(
    renderComponent(
      ElButton,
      mergeProps(buttonAttrs.value, {
        class: [buttonClass.value, mergedProps.value.content && 's-button-content'],
        onClick: handleClick,
      }),
      slots,
    ),
    [[vCopy, mergedProps.value.copy, undefined, { hover: true }]],
  )
</script>

<style lang="scss" scoped>
.s-button:focus-visible {
  outline: 2px solid var(--s-button-focus-color, var(--s-theme-primary, var(--el-color-primary))) !important;
  outline-offset: 2px;
}

.el-button.is-link:not(.s-button--theme):not(.el-button--success):not(.el-button--warning):not(.el-button--danger):not(
    .el-button--info
  ):not(.is-disabled) {
  --el-button-hover-link-text-color: var(--s-sybz-primary-hover);
}

.s-button--icon-end.s-button--icon-end {
  flex-direction: row-reverse;

  :deep(.el-icon + span) {
    margin-right: 6px;
    margin-left: 0;
  }

  &.el-button--large :deep(.el-icon + span) {
    margin-right: 8px;
  }

  &.el-button--small :deep(.el-icon + span) {
    margin-right: 4px;
  }
}

.s-button--ghost.s-button--ghost.s-button--ghost {
  --el-button-bg-color: transparent;
  --el-button-border-color: #ffffff;
  --el-button-text-color: #ffffff;
  --el-button-hover-bg-color: transparent;
  --el-button-hover-border-color: var(--el-color-primary-light-3);
  --el-button-hover-text-color: var(--el-color-primary-light-3);
  --el-button-active-bg-color: transparent;
  --el-button-active-border-color: var(--el-color-primary-dark-2);
  --el-button-active-text-color: var(--el-color-primary-dark-2);
  --el-button-disabled-bg-color: transparent;
  --el-button-disabled-border-color: rgba(255, 255, 255, 0.25);
  --el-button-disabled-text-color: rgba(255, 255, 255, 0.25);

  background: transparent;
  box-shadow: none;

  &.el-button--primary {
    --el-button-border-color: var(--el-color-primary);
    --el-button-text-color: var(--el-color-primary);
  }

  &.el-button--success {
    --el-button-border-color: var(--el-color-success);
    --el-button-text-color: var(--el-color-success);
    --el-button-hover-border-color: var(--el-color-success-light-3);
    --el-button-hover-text-color: var(--el-color-success-light-3);
    --el-button-active-border-color: var(--el-color-success-dark-2);
    --el-button-active-text-color: var(--el-color-success-dark-2);
  }

  &.el-button--warning {
    --el-button-border-color: var(--el-color-warning);
    --el-button-text-color: var(--el-color-warning);
    --el-button-hover-border-color: var(--el-color-warning-light-3);
    --el-button-hover-text-color: var(--el-color-warning-light-3);
    --el-button-active-border-color: var(--el-color-warning-dark-2);
    --el-button-active-text-color: var(--el-color-warning-dark-2);
  }

  &.el-button--danger {
    --el-button-border-color: var(--el-color-danger);
    --el-button-text-color: var(--el-color-danger);
    --el-button-hover-border-color: var(--el-color-danger-light-3);
    --el-button-hover-text-color: var(--el-color-danger-light-3);
    --el-button-active-border-color: var(--el-color-danger-dark-2);
    --el-button-active-text-color: var(--el-color-danger-dark-2);
  }

  &.el-button--info {
    --el-button-border-color: var(--el-color-info);
    --el-button-text-color: var(--el-color-info);
    --el-button-hover-border-color: var(--el-color-info-light-3);
    --el-button-hover-text-color: var(--el-color-info-light-3);
    --el-button-active-border-color: var(--el-color-info-dark-2);
    --el-button-active-text-color: var(--el-color-info-dark-2);
  }

  &.is-disabled,
  &.is-disabled:hover,
  &.is-disabled:focus,
  &.is-disabled:active {
    border-color: rgba(255, 255, 255, 0.25);
    background: transparent;
    color: rgba(255, 255, 255, 0.25);
    box-shadow: none;
  }
}
</style>
