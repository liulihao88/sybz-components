<template>
  <s-tooltip
    v-if="mergedProps.content"
    :content="mergedProps.content"
    :dangerouslyUseHTMLString="htmlStringEnabled"
    :show-slot="false"
    v-bind="mergedProps.tooltipAttrs"
  >
    <template #trigger>
      <el-button
        v-copy.hover="mergedProps.copy"
        v-bind="buttonAttrs"
        :class="['s-button-content', buttonClass]"
        @click="handleClick"
      >
        <template v-for="(arg, name, index) in $slots" #[name]>
          <slot :name="name" v-bind="arg" :index="index" />
        </template>
      </el-button>
    </template>
  </s-tooltip>
  <el-button v-else v-copy.hover="mergedProps.copy" v-bind="buttonAttrs" :class="buttonClass" @click="handleClick">
    <template v-for="(arg, name, index) in $slots" #[name]>
      <slot :name="name" v-bind="arg" :index="index" />
    </template>
  </el-button>
</template>

<script setup lang="ts">
import vCopy from '@/directives/copy'
import type { SybzComponentTheme } from '../../../types/component-props'
import { computed, getCurrentInstance, ref, useAttrs } from 'vue'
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
  time?: number
  content?: string
  tooltipAttrs?: Record<string, any>
  dangerouslyUseHTMLString?: boolean
  theme?: SybzComponentTheme
  variant?: '' | 'outline' | 'gradient'
  /** 按钮尺寸，默认 default；常规按钮高度依次为 20 / 24 / 32 / 40px */
  size?: 'mini' | 'small' | 'default' | 'large'
  round?: boolean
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
  size: 'default',
  round: false,
  width: '',
  height: '',
  hoverAnimation: false,
  ghost: false,
  iconPlacement: 'start',
})

const attrs = useAttrs()
// Tooltip 的触发按钮位于插槽内，需要显式继承调用方的 scoped CSS 标记。
const callerScopeId = getCurrentInstance()?.vnode.scopeId
const mergedProps = useGlobalComponentConfig('button', props)
const { style } = useStyleProps()
const htmlStringEnabled = computed(() => Boolean(mergedProps.value.dangerouslyUseHTMLString))

const emits = defineEmits<{
  click: [evt: MouseEvent]
}>()

const lastClickTime = ref<number | null>(null)

const loading = ref(false)

const buttonAttrs = computed(() => {
  const normalizedAttrs = { ...attrs }
  const isMini = mergedProps.value.size === 'mini'
  if (callerScopeId) normalizedAttrs[callerScopeId] = ''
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
    loading: loading.value,
    size: isMini ? 'small' : mergedProps.value.size || undefined,
    round: mergedProps.value.round,
    disabled: mergedProps.value.disabled,
    ...normalizedAttrs,
    // 默认仍渲染成普通 button，href 只负责点击跳转。
    role: normalizedAttrs.role ?? (mergedProps.value.href ? 'link' : undefined),
    style: [
      {
        ...processWidth(mergedProps.value.width),
        height: buttonHeight,
        minHeight: buttonHeight,
        ...(isMini
          ? {
              '--el-button-size': '20px',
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

const buttonClass = computed(() => ({
  's-button--theme': mergedProps.value.theme !== 'default',
  's-button--hover-animation': mergedProps.value.hoverAnimation,
  's-button--mini': mergedProps.value.size === 'mini',
  's-button--ghost': mergedProps.value.ghost,
  's-button--icon-end': mergedProps.value.iconPlacement === 'end',
  's-button--chenghua': mergedProps.value.theme === 'chenghua',
  's-button--chenghua-outline': mergedProps.value.theme === 'chenghua' && mergedProps.value.variant === 'outline',
  's-button--chenghua-gradient': mergedProps.value.theme === 'chenghua' && mergedProps.value.variant === 'gradient',
  's-button--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-button--sybz': mergedProps.value.theme === 'sybz',
  's-button--shijingshan-outline': mergedProps.value.theme === 'shijingshan' && mergedProps.value.variant === 'outline',
  's-button--sybz-outline': mergedProps.value.theme === 'sybz' && mergedProps.value.variant === 'outline',
  's-button--shijingshan-gradient':
    mergedProps.value.theme === 'shijingshan' && mergedProps.value.variant === 'gradient',
  's-button--sybz-gradient': mergedProps.value.theme === 'sybz' && mergedProps.value.variant === 'gradient',
}))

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
  if (mergedProps.value.time === 0) {
    emits('click', evt)
    navigateHref(evt)
    return
  }

  const now = Date.now()
  if (lastClickTime.value === null || now - lastClickTime.value >= mergedProps.value.time) {
    loading.value = true
    emits('click', evt)
    navigateHref(evt)
    lastClickTime.value = now

    setTimeout(() => {
      loading.value = false
    }, mergedProps.value.time)
  }
}
</script>

<style lang="scss" scoped>
.el-button.is-link:not(.s-button--theme):not(.el-button--success):not(.el-button--warning):not(.el-button--danger):not(
    .el-button--info
  ):not(.is-disabled) {
  --el-button-hover-link-text-color: var(--s-sybz-primary-hover);
}

.s-button--icon-end {
  flex-direction: row-reverse;

  .el-icon + span {
    margin-right: 6px;
    margin-left: 0;
  }

  &.el-button--large .el-icon + span {
    margin-right: 8px;
  }

  &.el-button--small .el-icon + span {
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
