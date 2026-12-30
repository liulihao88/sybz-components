<template>
  <div class="s-dialog" :class="componentClass" :style="style">
    <component
      :is="panelComponent"
      v-bind="{
        ...defaultPanelAttrs,
        modelValue: mergedProps.modelValue,
        bodyClass: drawerBodyClass,
        closeOnClickModal: true,
        destroyOnClose: mergedProps.destroyOnClose,
        draggable: !isMobile,
        ...$attrs,
        ...(isMobile ? { draggable: false } : {}),
        class: panelClass,
        style: [attrs.style, panelHeightStyle, minimizedStyle],
        fullscreen: isFullscreen,
        ...(isMinimized ? { modal: true, lockScroll: true, draggable: false } : {}),
      }"
      @close="handleClose"
      @closed="resetHeaderState"
    >
      <template #header>
        <div ref="headerRef" class="s-dialog__header" @mousedown.capture="handleMinimizedDrag">
          <span v-if="!mergedProps.hideHeaderIcon" class="s-dialog__header-icon-box">
            <slot name="headerIcon">
              <svg
                v-if="!isBusinessTheme"
                class="s-dialog__header-icon"
                viewBox="0 0 1024 1024"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M192 160h384c35.36 0 64 28.64 64 64v96h192c35.36 0 64 28.64 64 64v448c0 35.36-28.64 64-64 64H448c-35.36 0-64-28.64-64-64v-96H192c-35.36 0-64-28.64-64-64V224c0-35.36 28.64-64 64-64zm0 64v448h192V384c0-35.36 28.64-64 64-64h128v-96H192zm256 160v448h384V384H448z"
                />
                <path
                  fill="currentColor"
                  d="M544 480h192a32 32 0 1 1 0 64H544a32 32 0 1 1 0-64zm0 128h192a32 32 0 1 1 0 64H544a32 32 0 1 1 0-64z"
                />
              </svg>
            </slot>
          </span>
          <span class="s-dialog__header-content" @mousedown="handleHeaderTextMouseDown">
            <slot name="header">
              <span class="s-dialog__header-title-row">
                <span class="s-dialog__header-title">
                  <RichTextContent
                    v-if="mergedProps.dangerouslyUseHTMLString"
                    :html="dialogTitle"
                    :theme="dialogButtonTheme"
                  />
                  <template v-else>{{ dialogTitle }}</template>
                </span>
                <span v-if="$slots.append || mergedProps.append" class="s-dialog__header-append">
                  <RichTextContent v-if="mergedProps.dangerouslyUseHTMLString" :theme="dialogButtonTheme">
                    <slot name="append">{{ mergedProps.append }}</slot>
                  </RichTextContent>
                  <slot v-else name="append">{{ mergedProps.append }}</slot>
                </span>
              </span>
              <span v-if="$slots['sub-title'] || mergedProps.subTitle" class="s-dialog__header-sub-title">
                <RichTextContent v-if="mergedProps.dangerouslyUseHTMLString" :theme="dialogButtonTheme">
                  <slot name="sub-title">{{ mergedProps.subTitle }}</slot>
                </RichTextContent>
                <slot v-else name="sub-title">{{ mergedProps.subTitle }}</slot>
              </span>
            </slot>
          </span>
          <div
            v-if="$slots.extra || mergedProps.extra"
            class="s-dialog__header-extra"
            @mousedown="handleHeaderTextMouseDown"
          >
            <RichTextContent v-if="mergedProps.dangerouslyUseHTMLString" :theme="dialogButtonTheme">
              <slot name="extra">{{ mergedProps.extra }}</slot>
            </RichTextContent>
            <slot v-else name="extra">{{ mergedProps.extra }}</slot>
          </div>
          <div
            v-if="mergedProps.headerActions && !isDrawer"
            class="s-dialog__window-actions"
            :class="{ 'is-without-close': isCloseHidden }"
            @mousedown.stop
          >
            <button
              v-if="isMinimized"
              type="button"
              class="s-dialog__window-button"
              title="恢复"
              aria-label="恢复弹框"
              @click="restoreDialog"
            >
              <SIcon icon="mdi:fullscreen" :size="dialogIconSize + 6" color="inherit" />
            </button>
            <template v-else>
              <button
                type="button"
                class="s-dialog__window-button"
                title="最小化"
                aria-label="最小化弹框"
                @click="minimizeDialog"
              >
                <SIcon icon="Minus" :size="dialogIconSize" color="inherit" />
              </button>
              <button
                type="button"
                class="s-dialog__window-button"
                :title="isFullscreen ? '还原窗口' : '全屏'"
                :aria-label="isFullscreen ? '还原窗口' : '全屏'"
                @click="toggleFullscreen"
              >
                <SIcon
                  :icon="isFullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'"
                  :size="dialogIconSize + 6"
                  color="inherit"
                />
              </button>
            </template>
          </div>
        </div>
      </template>
      <div v-loading="mergedProps.loading" v-body-style="mergedProps.bodyStyle" :class="slotBoxClass">
        <template v-if="confirmSemantic.variant === 'delete' && !$slots.default">
          <template v-if="confirmSemantic.hasTarget">
            确认要删除
            <s-tag class="s-dialog__target" type="danger" :theme="dialogButtonTheme">
              <slot name="target">{{ confirmSemantic.target }}</slot>
            </s-tag>
            吗? 删除后不可恢复。
          </template>
          <template v-else>{{ confirmSemantic.defaultMessage }}</template>
        </template>
        <slot v-else></slot>
      </div>
      <template v-if="mergedShowFooter" #footer>
        <slot name="footer">
          <div v-if="$slots.footerLeft || mergedProps.footerLeft" class="s-dialog__footer-left">
            <RichTextContent v-if="mergedProps.dangerouslyUseHTMLString" :theme="dialogButtonTheme">
              <slot name="footerLeft">{{ mergedProps.footerLeft }}</slot>
            </RichTextContent>
            <slot v-else name="footerLeft">{{ mergedProps.footerLeft }}</slot>
          </div>
          <s-button
            v-if="mergedProps.showCancel"
            class="s-dialog__cancel-button"
            v-bind="cancelButtonAttrs"
            :loading="cancelLoading || cancelButtonLoading"
            :type="cancelButtonType"
            :theme="dialogButtonTheme"
            @click="handleCancelClose"
          >
            {{ mergedProps.cancelText }}
          </s-button>
          <s-button
            v-if="mergedProps.showConfirm"
            :id="confirmButtonId"
            class="s-dialog__confirm-button"
            v-bind="confirmButtonAttrs"
            :loading="confirmLoading || confirmButtonLoading"
            :type="confirmButtonType"
            :theme="dialogButtonTheme"
            @click="confirmHandler"
          >
            {{ dialogConfirmText }}
          </s-button>
        </slot>
      </template>
    </component>
  </div>
</template>

<script lang="ts">
const openDialogStack: number[] = []
let nextDialogId = 0
</script>

<script setup lang="ts">
import { isSybzTheme } from '../../../utils/src/theme'
import type { SDialogEmits, SDialogSize, SDialogTheme, SybzComponentTheme } from '../../../types/component-props'
import { ref, computed, nextTick, watch, useAttrs, onBeforeUnmount, onMounted, getCurrentInstance, useId } from 'vue'
import type { CSSProperties, Directive } from 'vue'
import { getType, processWidth } from '@sybz-components/utils'
import { resolveConfirmSemantic } from '@/utils/src/confirmSemantic'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import { useStyleProps } from '@/hooks/useStyleProps'
import SIcon from '@/components/icon/src/index.vue'
import SButton from '@/components/button/src/index.vue'
import STag from '@/components/tag/src/index.vue'
import RichTextContent from '@/components/utils/RichTextContent.vue'

defineOptions({
  name: 'SDialog',
})

type DialogButtonAttrs = Partial<InstanceType<typeof SButton>['$props']> & Record<string, any>

const attrs = useAttrs()
const emits = defineEmits<SDialogEmits>()
const instance = getCurrentInstance()
const dialogInstanceId = ++nextDialogId
const confirmButtonId = `s-dialog-confirm-${useId()}`
function hasEventListener(name: string) {
  const key = `on${name.charAt(0).toUpperCase()}${name.slice(1)}`
  const listener = instance?.vnode.props?.[key]
  return Array.isArray(listener) ? listener.some((item) => typeof item === 'function') : typeof listener === 'function'
}
function handleHeaderTextMouseDown(event: MouseEvent) {
  if (event.button !== 0 || !(event.target instanceof Node)) return
  if (event.target instanceof Element && event.target.closest('button, a, input, select, textarea, [role="button"]'))
    return
  const textNodes = event.target.ownerDocument.createTreeWalker(event.target, NodeFilter.SHOW_TEXT)
  while (textNodes.nextNode()) {
    const node = textNodes.currentNode
    const text = node.textContent?.trim()
    if (!text) continue
    const range = node.ownerDocument.createRange()
    range.selectNodeContents(node)
    if (
      Array.from(range.getClientRects()).some(
        (rect) =>
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom,
      )
    ) {
      event.stopPropagation()
      return
    }
  }
}
interface DialogProps {
  /** 关闭按钮左侧平铺最小化 / 全屏操作；默认 false，仅 dialog 模式 */
  headerActions?: boolean
  /** 标题、extra 与 footerLeft 解析 HTML 和已注册组件标签，默认 true */
  dangerouslyUseHTMLString?: boolean
  modelValue?: boolean
  mode?: 'dialog' | 'drawer'
  variant?: 'default' | 'delete' | 'warning'
  target?: string | number
  title?: string
  subTitle?: string
  /** 主标题追加内容，支持 HTML / 组件标签；append 插槽优先 */
  append?: string
  /** 标题栏右侧额外内容，位于关闭 / 窗口操作按钮左侧；支持 HTML / 组件标签，extra 插槽优先 */
  extra?: string
  width?: string | number | boolean
  w?: string | number | boolean
  /** 整个弹窗或抽屉的高度，数字按 px 处理 */
  height?: string | number | boolean
  h?: string | number | boolean
  theme?: SDialogTheme
  /** 尺寸：mini / small / default / large，默认 default；mini 的底部按钮默认使用 small。drawer 模式下传其他宽度值按抽屉宽度处理 */
  size?: SDialogSize | (string & {}) | number
  cancel?: (...args: any[]) => any
  cancelText?: string
  confirmText?: string
  showFooter?: boolean
  /** 底部左侧内容，保留默认取消 / 确认按钮；支持 HTML / 组件标签，footerLeft 插槽优先 */
  footerLeft?: string
  showCancel?: boolean
  showConfirm?: boolean
  /** 关闭 Dialog 时销毁其中的内容；默认 true */
  destroyOnClose?: boolean
  confirmAttrs?: DialogButtonAttrs
  cancelAttrs?: DialogButtonAttrs
  enableConfirm?: boolean
  confirm?: (...args: any[]) => any
  /** 是否在内容区域显示加载状态 */
  loading?: boolean
  /** 弹窗或抽屉内容区样式；例如 { padding: 0 } */
  bodyStyle?: CSSProperties
  fillSlot?: boolean
  maximizeHeight?: boolean
  hideHeaderIcon?: boolean
  /** 是否使用主题色渐变标题栏；默认 false（白色） */
  headerGradient?: boolean
}

const props = withDefaults(defineProps<DialogProps>(), {
  modelValue: false,
  mode: 'dialog',
  variant: 'default',
  target: undefined,
  dangerouslyUseHTMLString: true,
  subTitle: '',
  append: '',
  extra: '',
  width: '',
  height: undefined,
  theme: 'default', // 弹框样式: default, norm, norm16, simple, chenghua, shijingshan, sybz, gulou
  size: 'default',
  cancel: undefined,
  cancelText: '取消',
  confirmText: undefined,
  // 是否显示底部操作按钮 :footer="null"
  showFooter: undefined,
  footerLeft: '',
  showCancel: true,
  showConfirm: true,
  destroyOnClose: true,
  confirmAttrs: () => ({}),
  cancelAttrs: () => ({}),
  enableConfirm: true,
  confirm: undefined,
  loading: false,
  bodyStyle: () => ({}),
  fillSlot: false,
  maximizeHeight: false,
  hideHeaderIcon: false,
  headerGradient: false,
  headerActions: false,
})
const mergedProps = useGlobalComponentConfig('dialog', props)
function updateDialogStack(open: boolean) {
  const index = openDialogStack.indexOf(dialogInstanceId)
  if (open) {
    if (index === -1) openDialogStack.push(dialogInstanceId)
  } else if (index !== -1) {
    openDialogStack.splice(index, 1)
  }
}
watch(() => mergedProps.value.modelValue, updateDialogStack, { immediate: true })
const { isMobile } = useMobile()
const { style } = useStyleProps()
// 默认插槽紧贴 Element Plus 的 body，内联样式可覆盖各主题的默认 padding。
const bodyStyleKeys = new WeakMap<HTMLElement, string[]>()
const applyBodyStyle = (content: HTMLElement, value: CSSProperties) => {
  const body = content.parentElement
  if (!body?.matches('.el-dialog__body, .el-drawer__body')) return

  for (const key of bodyStyleKeys.get(content) ?? []) body.style.removeProperty(key)
  const keys: string[] = []
  for (const [key, styleValue] of Object.entries(value ?? {})) {
    if (styleValue == null) continue
    const property = key.startsWith('--') ? key : key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
    body.style.setProperty(property, String(styleValue))
    keys.push(property)
  }
  bodyStyleKeys.set(content, keys)
}
const vBodyStyle: Directive<HTMLElement, CSSProperties> = {
  mounted: (el, binding) => applyBodyStyle(el, binding.value),
  updated: (el, binding) => applyBodyStyle(el, binding.value),
  beforeUnmount: (el) => applyBodyStyle(el, {}),
}
const isBusinessTheme = computed(() => isSybzTheme(mergedProps.value.theme))
const isDialogSize = (value: unknown): value is SDialogSize =>
  value === 'mini' || value === 'small' || value === 'default' || value === 'large'
const dialogSize = computed<SDialogSize>(() =>
  isDialogSize(mergedProps.value.size) ? mergedProps.value.size : 'default',
)
const dialogIconSize = computed(() => ({ mini: 14, small: 16, default: 18, large: 20 })[dialogSize.value])
const dialogButtonSize = computed(() => (dialogSize.value === 'mini' ? 'small' : dialogSize.value))

const getThemeClass = computed(() => {
  if (mergedProps.value.theme === 'norm') {
    return 's-norm-dialog'
  } else if (mergedProps.value.theme === 'chenghua') {
    return 's-chenghua-dialog'
  } else if (mergedProps.value.theme === 'sybz') {
    return 's-sybz-dialog'
  } else if (mergedProps.value.theme === 'shijingshan') {
    return 's-shijingshan-dialog'
  } else {
    return ''
  }
})

const componentClass = computed(() => {
  return [
    's-dialog__panel',
    getThemeClass.value,
    `s-dialog--${mergedProps.value.variant}`,
    `s-dialog--size-${dialogSize.value}`,
    isMobile.value ? 's-is-mobile' : '',
    ...confirmSemantic.value.classNames,
  ]
    .filter(Boolean)
    .join(' ')
})

const isDrawer = computed(() => mergedProps.value.mode === 'drawer')
const isCloseHidden = computed(() => attrs.showClose === false || attrs['show-close'] === false)
const dialogTitle = computed(() => confirmSemantic.value.title)
const dialogConfirmText = computed(() => confirmSemantic.value.confirmButtonText)
const fullscreenOverride = ref<boolean>()
const isFullscreen = computed(() => fullscreenOverride.value ?? (attrs.fullscreen === true || attrs.fullscreen === ''))
watch(
  () => attrs.fullscreen,
  () => {
    fullscreenOverride.value = undefined
  },
)
function toggleFullscreen() {
  if (isDrawer.value) return
  const next = !isFullscreen.value
  fullscreenOverride.value = next
  emits('update:fullscreen', next)
}
const headerRef = ref<HTMLElement>()
const isMinimized = ref(false)
const minimizedStyle = ref<CSSProperties>()
let savedTransform = ''
let savedScroll: { element: HTMLElement; top: number; left: number }[] = []
let stopMinimizedDrag: (() => void) | undefined
function handleMinimizedDrag(event: MouseEvent) {
  if (isMobile.value || !isMinimized.value || event.button !== 0 || attrs.draggable === false) return
  if (!(event.target instanceof Element) || event.target.closest('button, a, input, select, textarea, [role="button"]'))
    return
  const panel = headerRef.value?.closest<HTMLElement>('.el-dialog')
  if (!panel) return
  event.preventDefault()
  event.stopPropagation()
  stopMinimizedDrag?.()
  const rect = panel.getBoundingClientRect()
  const startX = event.clientX
  const startY = event.clientY
  const move = (next: MouseEvent) => {
    minimizedStyle.value = {
      ...minimizedStyle.value,
      left: `${Math.max(0, Math.min(window.innerWidth - rect.width, rect.left + next.clientX - startX))}px`,
      top: `${Math.max(0, Math.min(window.innerHeight - rect.height, rect.top + next.clientY - startY))}px`,
    }
  }
  const stop = () => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', stop)
    window.removeEventListener('blur', stop)
    stopMinimizedDrag = undefined
  }
  stopMinimizedDrag = stop
  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', stop)
  window.addEventListener('blur', stop)
}
function minimizeDialog() {
  const panel = headerRef.value?.closest<HTMLElement>('.el-dialog')
  if (!panel) return
  const rect = panel.getBoundingClientRect()
  savedTransform = panel.style.transform
  savedScroll = Array.from(panel.querySelectorAll<HTMLElement>('.el-dialog__body, .el-dialog__body *'))
    .filter((element) => element.scrollTop !== 0 || element.scrollLeft !== 0)
    .map((element) => ({ element, top: element.scrollTop, left: element.scrollLeft }))
  // 最小化后收成紧凑的悬浮条，停在原窗口右上角（最小化按钮附近），
  // 这样恢复按钮仍在鼠标附近，不会跑到窗口另一侧。
  const width = Math.min(240, rect.width, window.innerWidth - 32)
  const maxLeft = Math.max(0, window.innerWidth - width - 16)
  const maxTop = Math.max(0, window.innerHeight - 60)
  minimizedStyle.value = {
    position: 'fixed',
    top: `${Math.max(0, Math.min(maxTop, rect.top))}px`,
    left: `${Math.max(0, Math.min(maxLeft, rect.right - width))}px`,
    width: `${width}px`,
    margin: 0,
    transform: 'none',
  }
  isMinimized.value = true
  emits('update:minimized', true)
  void nextTick(() => headerRef.value?.querySelector<HTMLButtonElement>('.s-dialog__window-button')?.focus())
}
function restoreDialog() {
  stopMinimizedDrag?.()
  const wasMinimized = isMinimized.value
  isMinimized.value = false
  minimizedStyle.value = undefined
  if (wasMinimized) emits('update:minimized', false)
  void nextTick(() => {
    const panel = headerRef.value?.closest<HTMLElement>('.el-dialog')
    if (panel) panel.style.transform = savedTransform
    for (const { element, top, left } of savedScroll) {
      element.scrollTop = top
      element.scrollLeft = left
    }
    savedScroll = []
    headerRef.value?.querySelector<HTMLButtonElement>('.s-dialog__window-button')?.focus()
  })
}
function resetHeaderState() {
  stopMinimizedDrag?.()
  const wasMinimized = isMinimized.value
  isMinimized.value = false
  minimizedStyle.value = undefined
  fullscreenOverride.value = undefined
  if (wasMinimized) emits('update:minimized', false)
  savedTransform = ''
  savedScroll = []
}
watch(
  () => mergedProps.value.headerActions,
  (value) => {
    if (!value && isMinimized.value) restoreDialog()
  },
)
watch(
  () => mergedProps.value.mode,
  () => resetHeaderState(),
)

const panelWidth = computed(() => processWidth(mergedProps.value.width, true))
const panelHeight = computed(() => processWidth(mergedProps.value.height, true))
const hasPanelHeight = computed(() => !!panelHeight.value && !isFullscreen.value)
const panelHeightStyle = computed(() =>
  hasPanelHeight.value
    ? {
        height: panelHeight.value,
        maxHeight: isDrawer.value ? '100dvh' : 'calc(100dvh - 10px)',
      }
    : {},
)

const drawerPanelSize = computed(() => {
  if (panelWidth.value) return panelWidth.value
  const size = mergedProps.value.size
  if ((typeof size === 'string' || typeof size === 'number') && !isDialogSize(size)) return size
  return isMobile.value ? '100vw' : 'min(480px, calc(100vw - 32px))'
})

const defaultPanelAttrs = computed(() => {
  return isDrawer.value
    ? {
        size: drawerPanelSize.value,
      }
    : {
        width: panelWidth.value || (isMobile.value ? 'calc(100vw - 16px)' : '640px'),
        ...(hasPanelHeight.value ? { alignCenter: true } : {}),
      }
})

const panelClass = computed(() => {
  return [
    's-dialog',
    isMinimized.value ? 's-dialog--minimized' : '',
    mergedProps.value.headerActions && !isDrawer.value ? 's-dialog--window-actions' : '',
    isCloseHidden.value ? 's-dialog--without-close' : '',
    componentClass.value,
    attrs.class,
    mergedShowFooter.value ? 's-dialog--has-footer' : '',
    mergedProps.value.loading ? 's-dialog__content-loading' : '',
    hasPanelHeight.value ? 's-dialog__fixed-height' : '',
    isDrawer.value ? 's-dialog__drawer' : '',
    mergedProps.value.headerGradient ? 's-dialog--header-gradient' : '',
    !isDrawer.value && !isFullscreen.value && !hasPanelHeight.value && mergedProps.value.maximizeHeight
      ? 's-dialog__maximize-height'
      : '',
    isDrawer.value && mergedProps.value.theme === 'chenghua' ? 's-dialog__drawer--chenghua' : '',
    isDrawer.value && mergedProps.value.theme === 'shijingshan' ? 's-dialog__drawer--shijingshan' : '',
    isDrawer.value && mergedProps.value.theme === 'sybz' ? 's-dialog__drawer--sybz' : '',
  ].filter(Boolean)
})

const mergedShowFooter = computed(() => {
  return mergedProps.value.showFooter ?? true
})

const dialogButtonTheme = computed<SybzComponentTheme>(() => {
  if (isSybzTheme(mergedProps.value.theme)) {
    return mergedProps.value.theme
  }

  return 'default'
})

const confirmSemantic = computed(() =>
  resolveConfirmSemantic({
    variant: mergedProps.value.variant,
    target: mergedProps.value.target,
    theme: dialogButtonTheme.value,
    title: mergedProps.value.title,
    confirmButtonText: mergedProps.value.confirmText,
  }),
)

const mergedConfirmAttrs = computed<DialogButtonAttrs>(() => {
  return {
    size: dialogButtonSize.value,
    icon: isBusinessTheme.value ? '' : 'el-icon-check',
    ...mergedProps.value.confirmAttrs,
  }
})

const mergedCancelAttrs = computed<DialogButtonAttrs>(() => {
  const cancelAttrs = mergedProps.value.cancelAttrs ?? {}
  return {
    size: dialogButtonSize.value,
    icon: isBusinessTheme.value ? '' : 'el-icon-close',
    ...cancelAttrs,
    style:
      mergedProps.value.variant === 'delete' || mergedProps.value.variant === 'warning'
        ? [
            {
              '--el-button-bg-color': 'transparent',
              '--el-button-border-color': 'var(--s-confirm-semantic-cancel-border-color)',
              '--el-button-text-color': 'var(--s-confirm-semantic-cancel-text-color)',
              '--el-button-hover-bg-color': 'var(--el-fill-color-light)',
              '--el-button-hover-border-color': 'var(--s-confirm-semantic-cancel-border-color)',
              '--el-button-hover-text-color': 'var(--s-confirm-semantic-cancel-text-color)',
              '--el-button-active-bg-color': 'var(--el-fill-color)',
              '--el-button-active-border-color': 'var(--s-confirm-semantic-cancel-border-color)',
              '--el-button-active-text-color': 'var(--s-confirm-semantic-cancel-text-color)',
            },
            cancelAttrs.style,
          ]
        : cancelAttrs.style,
  }
})

const getButtonType = (type: unknown, defaultType = '') => {
  return typeof type === 'string' && type ? type : defaultType
}

const cancelButtonAttrs = computed(() => {
  const { type: _type, ...buttonAttrs } = mergedCancelAttrs.value
  return buttonAttrs
})
const cancelButtonType = computed(() => {
  return getButtonType(mergedCancelAttrs.value.type)
})

const confirmButtonAttrs = computed(() => {
  const { type: _type, ...buttonAttrs } = mergedConfirmAttrs.value
  return buttonAttrs
})
const confirmButtonType = computed(() => {
  return getButtonType(mergedConfirmAttrs.value.type, confirmSemantic.value.confirmButtonType)
})
const confirmButtonLoading = computed(() => mergedConfirmAttrs.value.loading === true)
const cancelButtonLoading = computed(() => mergedCancelAttrs.value.loading === true)

const drawerBodyClass = computed(() => {
  return mergedProps.value.mode === 'drawer' && mergedProps.value.fillSlot ? 's-dialog__drawer-body--fill' : ''
})

const slotBoxClass = computed(() => {
  if (isFullscreen.value) {
    return 'dialog_fullscreen'
  }
  return mergedProps.value.fillSlot ? 'dialog_slot_box dialog_slot_box--fill' : 'dialog_slot_box'
})
const confirmLoading = ref(false)
const cancelLoading = ref(false)
async function confirmHandler(event?: Event) {
  if (mergedProps.value.confirm && getType(mergedProps.value.confirm) === 'function') {
    confirmLoading.value = true
    try {
      await Promise.resolve(mergedProps.value.confirm())
    } catch (error) {
      emits('error', error, 'confirm')
    } finally {
      confirmLoading.value = false
    }
  } else if (hasEventListener('confirm')) {
    emits('confirm', event)
  } else {
    handleClose()
  }
}
async function handleCancelClose(event?: Event) {
  if (mergedProps.value.cancel && getType(mergedProps.value.cancel) === 'function') {
    cancelLoading.value = true
    try {
      await Promise.resolve(mergedProps.value.cancel())
    } catch (error) {
      emits('error', error, 'cancel')
    } finally {
      cancelLoading.value = false
    }
  } else if (hasEventListener('cancel')) {
    emits('cancel', event)
  } else {
    handleClose()
  }
}

function handleClose() {
  emits('update:modelValue', false)
}

// 这些元素自身有回车行为(换行、按钮/链接激活), 回车时不再触发确认
const ENTER_SELF_HANDLED_SELECTOR =
  'textarea, button, a[href], input[type="submit"], input[type="button"], [role="button"]'

// 下拉框、日期面板、自动补全等弹层展开时, 回车用于选中选项, 不再触发确认
function hasOpenPopper() {
  return Array.from(document.querySelectorAll<HTMLElement>('.el-popper')).some(
    (el) => el.style.display !== 'none' && el.getClientRects().length > 0,
  )
}

// 只有当弹框打开时, 且按的是回车键, 且回车没有被输入框、按钮、展开的弹层等占用时, 才走confirm
// 用 keydown 而不是 keypress: 输入法组词状态(isComposing)在 keydown 上更可靠, 且能识别业务代码的 preventDefault
function onkeydown(event: KeyboardEvent) {
  if (
    isMinimized.value ||
    mergedProps.value.modelValue !== true ||
    event.code !== 'Enter' ||
    event.repeat ||
    openDialogStack[openDialogStack.length - 1] !== dialogInstanceId
  ) {
    return
  }
  if (
    !mergedProps.value.enableConfirm ||
    !mergedProps.value.showConfirm ||
    !mergedShowFooter.value ||
    confirmLoading.value ||
    confirmButtonLoading.value ||
    Boolean(mergedConfirmAttrs.value.disabled)
  ) {
    return
  }
  // 输入法组词中的回车、已被业务代码阻止默认行为的回车不触发确认
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) {
    return
  }
  const panel = headerRef.value?.closest<HTMLElement>('.el-dialog, .el-drawer')
  if (!panel) return
  const target = event.target
  if (
    target instanceof Node &&
    target !== document.body &&
    target !== document.documentElement &&
    !panel.contains(target)
  ) {
    return
  }
  if (target instanceof HTMLElement && (target.isContentEditable || target.closest(ENTER_SELF_HANDLED_SELECTOR))) {
    return
  }
  if (hasOpenPopper()) {
    return
  }
  confirmHandler(event)
}

const panelComponent = computed(() => (isDrawer.value ? 'el-drawer' : 'el-dialog'))

defineExpose({
  minimize: minimizeDialog,
  restore: restoreDialog,
  toggleFullscreen,
})

onMounted(() => {
  document.addEventListener('keydown', onkeydown)
})

onBeforeUnmount(() => {
  stopMinimizedDrag?.()
  updateDialogStack(false)
  document.removeEventListener('keydown', onkeydown)
})
</script>

<style lang="scss" scoped>
:global(.s-dialog__fixed-height) {
  display: flex;
  flex-direction: column;
  min-height: 0 !important;
  overflow: hidden;
}

:global(.s-dialog__fixed-height .el-dialog__body),
:global(.s-dialog__fixed-height .el-drawer__body) {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

:global(.s-dialog__fixed-height .dialog_slot_box) {
  flex: 1 1 auto;
  min-height: 0;
  max-height: none;
  overflow-y: auto;
}

:global(.s-dialog__fixed-height .dialog_slot_box--fill) {
  height: auto;
  overflow: hidden;
}

:global(.s-dialog__content-loading .el-dialog__body),
:global(.s-dialog__content-loading .el-drawer__body) {
  display: flex;
  flex-direction: column;
}

:global(.s-dialog__content-loading .el-dialog__body > .dialog_slot_box),
:global(.s-dialog__content-loading .el-drawer__body > .dialog_slot_box) {
  flex: 1 1 auto;
  min-height: 20px;
}

.s-dialog {
  &.s-shijingshan-dialog.s-dialog--warning {
    :deep(.s-dialog__confirm-button) {
      --s-sjs-button-type-color: #f59e0b;
    }
  }
  &.s-sybz-dialog.s-dialog--warning {
    :deep(.s-dialog__confirm-button) {
      --s-sybz-button-type-color: var(--s-sybz-warning);
    }
  }

  &.s-dialog--delete {
    :deep(.el-dialog__header),
    :deep(.el-drawer__header) {
      background: var(--s-confirm-semantic-color) !important;
      border-bottom-color: var(--s-confirm-semantic-color) !important;
    }
  }

  &.s-dialog--warning {
    :deep(.el-dialog__header),
    :deep(.el-drawer__header) {
      background: var(--s-confirm-semantic-color) !important;
      border-bottom-color: var(--s-confirm-semantic-color) !important;
    }
  }

  &.s-dialog--delete,
  &.s-dialog--warning {
    .s-dialog__header,
    .s-dialog__header-content,
    .s-dialog__header-sub-title,
    .s-dialog__header-append,
    :deep(.el-dialog__close),
    :deep(.el-drawer__close-btn) {
      color: #fff !important;
    }

    :deep(.el-dialog__headerbtn:hover),
    :deep(.el-dialog__headerbtn:focus),
    :deep(.el-drawer__close-btn:hover),
    :deep(.el-drawer__close-btn:focus) {
      background: rgba(255, 255, 255, 0.14) !important;
    }
  }

  :deep(.el-dialog__header),
  :deep(.el-drawer__header) {
    padding: var(--s-dialog-header-padding-y, 10px) var(--s-dialog-header-padding-x, 16px);
    border-bottom: 0;
    font-weight: 700;
  }

  :deep(.el-dialog__header) {
    box-sizing: border-box;
    min-height: calc(var(--s-dialog-close-button-size, 45px) + 2 * var(--s-dialog-close-inset, 4px));
    padding-right: var(--s-dialog-header-right-padding, 40px);
  }

  :deep(.el-drawer__header) {
    margin-bottom: 0;
  }
  :deep(.s-dialog__drawer) {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
    box-shadow: -16px 0 42px rgb(15 23 42 / 16%);
  }
  :deep(.s-dialog__drawer .el-drawer__header) {
    flex: 0 0 auto;
    min-height: var(--s-dialog-drawer-header-min-height, 56px);
    padding: var(--s-dialog-drawer-header-padding-y, 14px) var(--s-dialog-drawer-header-padding-x, 20px);
    border-bottom: 0;
  }
  :deep(.s-dialog__drawer .el-drawer__body) {
    flex: 1 1 auto;
    min-height: 0;
    padding: var(--s-dialog-drawer-body-padding, 20px);
    overflow-y: auto;
  }
  :deep(.s-dialog__drawer .el-drawer__footer) {
    flex: 0 0 auto;
    min-height: var(--s-dialog-drawer-footer-min-height, 56px);
    padding: var(--s-dialog-footer-padding-y, 10px) var(--s-dialog-drawer-footer-padding-x, 20px);
    border-top: 0;
    background: var(--el-fill-color-extra-light);
  }
  :deep(.s-dialog__drawer .el-drawer__close-btn) {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    line-height: 1;
    box-sizing: border-box;
    width: var(--s-dialog-drawer-close-size, 32px);
    height: var(--s-dialog-drawer-close-size, 32px);
    border-radius: 6px;
    color: var(--el-text-color-secondary);
  }
  :deep(.s-dialog__drawer .el-drawer__close-btn .el-icon) {
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  }
  :deep(.s-dialog__drawer .el-drawer__close-btn:hover) {
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
  }
  :deep(.el-dialog) {
    display: flex;
    flex-direction: column;
    padding: 0 !important;
  }
  :deep(.el-dialog__body) {
    flex: 1 1 auto;
    min-height: 0;
  }
  :deep(.s-dialog__maximize-height) {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    height: calc(100vh - 32px);
    height: calc(100dvh - 32px);
    max-height: calc(100vh - 32px);
    max-height: calc(100dvh - 32px);
    margin-top: 16px;
    margin-bottom: 16px;
    overflow: hidden;
  }
  :deep(.s-dialog__maximize-height .el-dialog__header),
  :deep(.s-dialog__maximize-height .el-dialog__footer) {
    flex: 0 0 auto;
  }
  :deep(.s-dialog__maximize-height .el-dialog__body) {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }
  :deep(.s-dialog__maximize-height .el-dialog__body .dialog_slot_box) {
    flex: 1 1 auto;
    min-height: 0;
    max-height: none;
    overflow-y: auto;
  }
  :deep(.s-dialog__maximize-height .el-dialog__body .dialog_slot_box--fill) {
    height: auto;
  }
  :deep(.el-dialog__body) {
    padding: var(--s-dialog-body-padding, 16px);
    .dialog_slot_box {
      min-height: 20px;
      overflow-y: auto;
    }
    .dialog_slot_box--fill {
      display: flex;
      flex-direction: column;
      height: calc(100vh - 30vh - 92px);
      min-height: 20px;
      overflow: hidden;
    }
    .dialog_fullscreen {
      overflow-y: auto;
    }
  }
  :deep(.s-dialog__drawer-body--fill) {
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    .dialog_slot_box {
      min-height: 20px;
      overflow-y: auto;
    }
    .dialog_slot_box--fill {
      display: flex;
      flex: 1;
      flex-direction: column;
      min-height: 0;
      overflow: hidden;
    }
    .dialog_fullscreen {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
  }
  :deep(.el-dialog__footer),
  :deep(.el-drawer__footer) {
    border-top: 0;
    padding: var(--s-dialog-footer-padding-y, 10px) var(--s-dialog-footer-padding-x, 16px);
    box-sizing: border-box;
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
  :deep(.el-drawer__footer) {
    justify-content: start;
    flex-direction: row-reverse;
    .el-button {
      margin-left: 0px;
      margin-right: 12px;
    }
  }
  :deep(.el-dialog__headerbtn) {
    top: 50%;
    right: var(--s-dialog-close-inset, 4px);
    width: var(--s-dialog-close-button-size, 45px);
    height: var(--s-dialog-close-button-size, 45px);
    transform: translateY(-50%);
  }
  .s-dialog__target {
    display: inline-flex;
    align-items: flex-start;
    box-sizing: border-box;
    max-width: calc(100% - 8px);
    height: auto;
    min-height: 24px;
    padding: 0 8px;
    margin: 0 4px;
    font-family: 'Roboto Mono', 'PingFang SC', monospace;
    font-size: 13px;
    font-weight: 600;
    line-height: 20px;
    vertical-align: middle;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  :deep(.s-dialog__target .el-tag__content) {
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
  }
}
</style>

<!-- ElDialog 可挂载到 body；面板布局按实际节点类名匹配，避免依赖外层 .s-dialog。 -->
<style lang="scss">
.s-dialog__panel {
  --s-dialog-close-button-size: var(--s-dialog-close-size, 45px);
  --s-dialog-header-right-padding: calc(var(--s-dialog-close-button-size) + 2 * var(--s-dialog-close-inset, 4px));

  &.s-dialog--size-mini {
    --s-dialog-header-padding-y: 4px;
    --s-dialog-header-padding-x: 10px;
    --s-dialog-header-min-height: 18px;
    --s-dialog-header-font-size: 13px;
    --s-dialog-header-icon-size: 14px;
    --s-dialog-header-icon-box-height: 18px;
    --s-dialog-header-subtitle-font-size: 12px;
    --s-dialog-body-padding: 8px;
    --s-dialog-footer-padding-y: 4px;
    --s-dialog-footer-padding-x: 10px;
    --s-dialog-close-size: 28px;
    --s-dialog-close-icon-size: 13px;
    --s-dialog-window-button-size: 28px;
    --s-dialog-drawer-header-padding-y: 6px;
    --s-dialog-drawer-header-padding-x: 12px;
    --s-dialog-drawer-header-min-height: 36px;
    --s-dialog-drawer-body-padding: 10px;
    --s-dialog-drawer-footer-padding-x: 12px;
    --s-dialog-drawer-footer-min-height: 36px;
    --s-dialog-drawer-close-size: 24px;
    --s-dialog-drawer-close-icon-size: 14px;
  }

  &.s-dialog--size-small {
    --s-dialog-header-padding-y: 6px;
    --s-dialog-header-padding-x: 12px;
    --s-dialog-header-min-height: 20px;
    --s-dialog-header-font-size: 14px;
    --s-dialog-header-icon-size: 15px;
    --s-dialog-header-icon-box-height: 20px;
    --s-dialog-header-subtitle-font-size: 12px;
    --s-dialog-body-padding: 12px;
    --s-dialog-footer-padding-y: 6px;
    --s-dialog-footer-padding-x: 12px;
    --s-dialog-close-size: 34px;
    --s-dialog-close-icon-size: 14px;
    --s-dialog-window-button-size: 32px;
    --s-dialog-drawer-header-padding-y: 10px;
    --s-dialog-drawer-header-padding-x: 16px;
    --s-dialog-drawer-header-min-height: 46px;
    --s-dialog-drawer-body-padding: 14px;
    --s-dialog-drawer-footer-padding-x: 16px;
    --s-dialog-drawer-footer-min-height: 46px;
    --s-dialog-drawer-close-size: 28px;
    --s-dialog-drawer-close-icon-size: 16px;
  }

  &.s-dialog--size-large {
    --s-dialog-header-padding-y: 14px;
    --s-dialog-header-padding-x: 20px;
    --s-dialog-header-min-height: 30px;
    --s-dialog-header-font-size: 18px;
    --s-dialog-header-icon-size: 18px;
    --s-dialog-header-icon-box-height: 24px;
    --s-dialog-header-subtitle-font-size: 14px;
    --s-dialog-body-padding: 20px;
    --s-dialog-footer-padding-y: 14px;
    --s-dialog-footer-padding-x: 20px;
    --s-dialog-close-size: 52px;
    --s-dialog-close-icon-size: 18px;
    --s-dialog-window-button-size: 44px;
    --s-dialog-drawer-header-padding-y: 18px;
    --s-dialog-drawer-header-padding-x: 24px;
    --s-dialog-drawer-header-min-height: 64px;
    --s-dialog-drawer-body-padding: 24px;
    --s-dialog-drawer-footer-padding-x: 24px;
    --s-dialog-drawer-footer-min-height: 64px;
    --s-dialog-drawer-close-size: 36px;
    --s-dialog-drawer-close-icon-size: 22px;
  }

  // 移动端：标题栏、正文和底栏都收紧，顶部只保留 16px 间距，不占用过多视口高度。
  &.s-is-mobile {
    --s-dialog-header-padding-y: 8px;
    --s-dialog-header-padding-x: 12px;
    --s-dialog-header-min-height: 22px;
    --s-dialog-header-font-size: 15px;
    --s-dialog-header-icon-size: 16px;
    --s-dialog-header-icon-box-height: 22px;
    --s-dialog-header-subtitle-font-size: 12px;
    --s-dialog-body-padding: 12px;
    --s-dialog-footer-padding-y: 8px;
    --s-dialog-footer-padding-x: 12px;
    --s-dialog-close-size: 36px;
    --s-dialog-close-icon-size: 16px;
    --s-dialog-window-button-size: 32px;
    --s-dialog-drawer-header-padding-y: 10px;
    --s-dialog-drawer-header-padding-x: 12px;
    --s-dialog-drawer-header-min-height: 44px;
    --s-dialog-drawer-body-padding: 12px;
    --s-dialog-drawer-footer-padding-x: 12px;
    --s-dialog-drawer-footer-min-height: 44px;
    --s-dialog-drawer-close-size: 28px;
    --s-dialog-drawer-close-icon-size: 18px;

    &.el-dialog {
      --el-dialog-margin-top: 16px;
      margin-top: 16px;
      margin-bottom: 16px;
    }

    &.el-dialog:not(.is-fullscreen, .s-dialog__fixed-height, .s-dialog__maximize-height) {
      max-width: calc(100vw - 16px);
      max-height: calc(100dvh - 32px);
    }
  }

  .s-dialog__header {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    min-height: var(--s-dialog-header-min-height, 0px);
    font-size: var(--s-dialog-header-font-size, 16px);
    color: var(--el-text-color-primary);
  }

  .s-dialog__header-icon-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    height: var(--s-dialog-header-icon-box-height, 22px);
  }

  .s-dialog__header-icon {
    display: block;
    width: var(--s-dialog-header-icon-size, 16px);
    height: var(--s-dialog-header-icon-size, 16px);
    color: currentColor;
  }

  .s-dialog__header-content {
    min-width: 0;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-wrap: anywhere;
    word-break: break-word;
    user-select: text;
  }

  .s-dialog__header-extra {
    display: inline-flex;
    align-items: center;
    align-self: center;
    gap: 8px;
    flex: 0 0 auto;
    min-width: 0;
    user-select: text;
  }

  &.s-dialog__drawer .s-dialog__header-extra {
    margin-right: 8px;
  }

  .s-dialog__footer-left {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 0 1 auto;
    min-width: 0;
    margin-right: auto;
  }

  .el-drawer__footer .s-dialog__footer-left {
    order: 1;
  }

  .s-dialog__header-title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .s-dialog__header-title {
    min-width: 0;
    line-height: 1.375;
    cursor: text;
    user-select: text;
  }

  .s-dialog__header-append {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex: 0 0 auto;
    user-select: text;
  }

  .s-dialog__header-append,
  .s-dialog__header-sub-title {
    color: var(--el-text-color-secondary);
    font-size: var(--s-dialog-header-subtitle-font-size, 13px);
    font-weight: 400;
    line-height: 20px;
  }

  .s-dialog__header-sub-title {
    cursor: text;
    user-select: text;
  }
}

.s-dialog__panel.el-dialog {
  display: flex;
  flex-direction: column;
  padding: 0 !important;

  &:not(.is-fullscreen, .s-dialog__fixed-height, .s-dialog__maximize-height) {
    max-height: calc(100dvh - var(--el-dialog-margin-top, 15vh) - 50px);
    overflow: hidden;
  }

  &.s-dialog__maximize-height {
    height: calc(100dvh - 32px);
    max-height: calc(100dvh - 32px);
    margin-top: 16px;
    margin-bottom: 16px;
    overflow: hidden;
  }

  > .el-dialog__header,
  > .el-dialog__footer {
    flex: 0 0 auto;
  }

  > .el-dialog__header {
    box-sizing: border-box;
    min-height: calc(var(--s-dialog-close-button-size, 45px) + 2 * var(--s-dialog-close-inset, 4px));
    padding: var(--s-dialog-header-padding-y, 10px) var(--s-dialog-header-right-padding, 40px)
      var(--s-dialog-header-padding-y, 10px) var(--s-dialog-header-padding-x, 16px);
    border-bottom: 0;
    font-weight: 700;
  }

  > .el-dialog__footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    box-sizing: border-box;
    padding: var(--s-dialog-footer-padding-y, 10px) var(--s-dialog-footer-padding-x, 16px);
    border-top: 0;
  }

  > .el-dialog__body {
    padding: var(--s-dialog-body-padding, 16px);
  }

  // 白色标题栏与正文连续排版，只保留 header 底部的一份间距。
  &:not(.s-dialog--header-gradient, .s-dialog--delete, .s-dialog--warning) > .el-dialog__body {
    padding-top: 0;
  }

  &.s-dialog--has-footer > .el-dialog__body {
    padding-bottom: 0;
  }

  &.is-fullscreen > .el-dialog__body {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-height: 0;
    overflow: hidden;

    > .dialog_fullscreen {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
    }
  }

  .el-dialog__headerbtn {
    top: 50%;
    right: var(--s-dialog-close-inset, 4px);
    width: var(--s-dialog-close-button-size, 45px);
    height: var(--s-dialog-close-button-size, 45px);
    transform: translateY(-50%);
  }

  .el-dialog__headerbtn .el-dialog__close {
    font-size: var(--s-dialog-close-icon-size, 16px);
  }

  .el-drawer__close-btn {
    width: var(--s-dialog-drawer-close-size, 32px);
    height: var(--s-dialog-drawer-close-size, 32px);
  }

  .el-drawer__close-btn .el-icon {
    font-size: var(--s-dialog-drawer-close-icon-size, 20px);
  }

  &:not(.is-fullscreen) > .el-dialog__body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;

    > .dialog_slot_box:not(.dialog_slot_box--fill) {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
    }
  }
}

// 默认 / norm 等非业务主题，headerGradient 用 Element Plus 主色恢复蓝色渐变标题栏。
.s-dialog__panel.s-dialog--header-gradient:not(.s-chenghua-dialog, .s-shijingshan-dialog, .s-sybz-dialog) {
  > .el-dialog__header {
    border-bottom: 0;
    color: #ffffff;
    background: linear-gradient(90deg, var(--el-color-primary) 0%, var(--el-color-primary-dark-2) 100%);
  }

  > .el-dialog__footer {
    border-top: 0;
  }

  .s-dialog__header {
    color: #ffffff;
  }

  .s-dialog__header-content {
    color: #ffffff;
  }

  .s-dialog__header-sub-title,
  .s-dialog__header-append {
    color: rgba(255, 255, 255, 0.78);
  }

  .el-dialog__headerbtn .el-dialog__close {
    color: rgba(255, 255, 255, 0.86);
  }

  .el-dialog__headerbtn:hover,
  .el-dialog__headerbtn:focus {
    background: rgba(255, 255, 255, 0.14);

    .el-dialog__close {
      color: #ffffff;
    }
  }
}

.s-dialog__panel.s-dialog--window-actions {
  --s-dialog-header-right-padding: calc(
    var(--s-dialog-close-button-size, 45px) + 2 * var(--s-dialog-window-button-size, 40px) + 2 *
      var(--s-dialog-close-inset, 4px) + 8px
  );
}
.s-dialog__panel.s-dialog--without-close {
  --s-dialog-header-right-padding: var(--s-dialog-header-padding-x, 16px);
}
.s-dialog__panel.s-dialog--window-actions.s-dialog--without-close {
  --s-dialog-header-right-padding: calc(
    2 * var(--s-dialog-window-button-size, 40px) + 2 * var(--s-dialog-close-inset, 4px) + 8px
  );
}
.s-dialog__panel > .el-dialog__header {
  position: relative;
}
.s-dialog__window-actions {
  display: flex;
  gap: 4px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: calc(var(--s-dialog-close-inset, 4px) + var(--s-dialog-close-button-size, 45px) + 4px);
  z-index: 1;
  &.is-without-close {
    right: var(--s-dialog-close-inset, 4px);
  }
}
.s-dialog__window-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--s-dialog-window-button-size, 40px);
  height: var(--s-dialog-window-button-size, 40px);
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  &:hover {
    background: var(--el-fill-color-light);
  }
  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
  }
  .s-icon {
    color: inherit;
  }
}
.s-dialog--header-gradient .s-dialog__window-button,
.s-dialog--delete .s-dialog__window-button,
.s-dialog--warning .s-dialog__window-button {
  color: #fff;
  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
}
.s-dialog__panel.el-dialog.s-dialog--minimized {
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
  .s-dialog__header {
    align-items: center;
    cursor: move;
  }

  .s-dialog__header-title-row,
  .s-dialog__header-content {
    min-width: 0;
    overflow: hidden;
  }

  .s-dialog__header-title-row {
    flex-wrap: nowrap;
  }

  .s-dialog__header-title {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .s-dialog__header-sub-title,
  .s-dialog__header-append {
    display: none;
  }

  > .el-dialog__body,
  > .el-dialog__footer {
    display: none !important;
  }
}
</style>
