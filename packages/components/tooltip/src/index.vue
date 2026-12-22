<template>
  <el-tooltip
    class="s-tooltip-box"
    v-bind="mergedTooltipAttrs"
    :style="style"
    :disabled="handleDisabled"
    :effect="mergedProps.effect"
  >
    <span
      v-if="mergedProps.showSlot"
      ref="textRef"
      class="s-tooltip-box__text"
      :class="{
        's-tooltip-box__text--multiline': isMultiLineClamp,
        's-tooltip-box__text--custom-trigger': hasDefaultSlot,
      }"
      :style="textStyle"
      v-bind="triggerAttrs"
      @click="contentClick"
    >
      <span ref="positionRef" class="s-tooltip-box__content">
        <slot>
          {{ $attrs.content }}
        </slot>
      </span>
    </span>
    <slot v-else name="trigger" />
    <template v-if="$slots.content" #content>
      <slot name="content"></slot>
    </template>
    <!-- 添加对 VNode 类型 content 的支持 -->
    <template v-else-if="isVNodeContent" #content>
      <component :is="dynamicComponent" />
    </template>
  </el-tooltip>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  useAttrs,
  useSlots,
} from 'vue'
import type { CSSProperties } from 'vue'
import { processWidth } from '@sybz-components/utils'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import { useStyleProps } from '@/hooks/useStyleProps'

defineOptions({
  name: 'STooltip',
  inheritAttrs: false,
})
const slots = useSlots()
const attrs = useAttrs()
const callerScopeId = getCurrentInstance()?.vnode.scopeId
const hasDefaultSlot = computed(() => Boolean(slots.default))

interface TooltipProps {
  width?: string | boolean
  w?: string | boolean
  lineClamp?: string | number
  showSlot?: boolean
  effect?: string
  /** 鼠标移入后延迟显示 tooltip 的时间，单位毫秒，默认值：0 */
  showAfter?: number
  dangerouslyUseHTMLString?: boolean
}

const props = withDefaults(defineProps<TooltipProps>(), {
  width: '100%',
  lineClamp: 1,
  showSlot: true,
  effect: 'dark',
  dangerouslyUseHTMLString: true,
})
const mergedProps = useGlobalComponentConfig('tooltip', props)
const { isMobile } = useMobile()
const { style } = useStyleProps()
const ownPropKeys = ['width', 'lineClamp', 'showSlot', 'effect', 'dangerouslyUseHTMLString']

const mergedTooltipAttrs = computed<Record<string, any>>(() => {
  const tooltipAttrs = Object.keys(mergedProps.value).reduce<Record<string, any>>((attrs, key) => {
    if (!ownPropKeys.includes(key)) {
      attrs[key] = mergedProps.value[key]
    }
    return attrs
  }, {})
  const forwardedAttrs = { ...attrs }
  delete forwardedAttrs.class
  delete forwardedAttrs.style
  // disabled 由 handleDisabled 统一计算，避免透传属性覆盖溢出判断结果。
  delete forwardedAttrs.disabled

  const htmlStringEnabled = mergedProps.value.dangerouslyUseHTMLString
  const rawContent =
    htmlStringEnabled ||
    attrs.rawContent ||
    attrs['raw-content'] ||
    tooltipAttrs.rawContent ||
    tooltipAttrs['raw-content']
  // 移动端没有 hover，未显式指定 trigger 时改用点击触发。
  const triggerConfigured = 'trigger' in forwardedAttrs || 'trigger' in tooltipAttrs

  return {
    ...(isMobile.value && !triggerConfigured ? { trigger: 'click' } : {}),
    ...forwardedAttrs,
    ...tooltipAttrs,
    rawContent: Boolean(rawContent),
    ...(useContentReference.value ? { referenceEl: contentReference.value } : {}),
  }
})

const positionRef = ref<HTMLElement>()
const useContentReference = computed(
  () =>
    mergedProps.value.showSlot &&
    (attrs.class != null || attrs.style != null) &&
    !('referenceEl' in attrs) &&
    !('reference-el' in attrs),
)

// 外层承接 class/style；定位取内部文本与外层内容区的交集，
// 排除 margin/padding，也排除被省略但仍占据布局宽度的文本。
const contentReference = computed(() => {
  const trigger = textRef.value
  const content = positionRef.value
  if (!trigger || !content) return undefined
  // Element Plus 运行时支持 Popper 虚拟参照，但 referenceEl 的声明仅接受 HTMLElement。
  return {
    contextElement: trigger,
    getBoundingClientRect: () => {
      const outer = trigger.getBoundingClientRect()
      const inner = content.getBoundingClientRect()
      const style = getComputedStyle(trigger)
      const scaleX = trigger.offsetWidth ? outer.width / trigger.offsetWidth : 1
      const scaleY = trigger.offsetHeight ? outer.height / trigger.offsetHeight : 1
      const inset = (property: string, scale: number) => (parseFloat(style.getPropertyValue(property)) || 0) * scale
      const left = Math.max(inner.left, outer.left + inset('border-left-width', scaleX) + inset('padding-left', scaleX))
      const top = Math.max(inner.top, outer.top + inset('border-top-width', scaleY) + inset('padding-top', scaleY))
      const right = Math.min(
        inner.right,
        outer.right - inset('border-right-width', scaleX) - inset('padding-right', scaleX),
      )
      const bottom = Math.min(
        inner.bottom,
        outer.bottom - inset('border-bottom-width', scaleY) - inset('padding-bottom', scaleY),
      )
      return new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top))
    },
  } as unknown as HTMLElement
})

const triggerAttrs = computed(() => {
  const triggerAttrs = { ...attrs }
  const tooltipOnlyAttrs = [
    'content',
    'rawContent',
    'raw-content',
    'placement',
    'trigger',
    'showAfter',
    'show-after',
    'hideAfter',
    'hide-after',
    'visible',
    'disabled',
  ]

  tooltipOnlyAttrs.forEach((key) => {
    delete triggerAttrs[key]
  })
  if (callerScopeId) triggerAttrs[callerScopeId] = ''

  return triggerAttrs
})

const normalizedLineClamp = computed(() => {
  const lineClamp = Number(mergedProps.value.lineClamp)
  if (!Number.isFinite(lineClamp) || lineClamp <= 0) {
    return 1
  }
  return Math.floor(lineClamp)
})

const isMultiLineClamp = computed(() => normalizedLineClamp.value > 1)

const textStyle = computed<CSSProperties>(() => {
  const baseStyle: CSSProperties = {
    maxWidth: processWidth(mergedProps.value.width, true),
  }

  if (!isMultiLineClamp.value) {
    return baseStyle
  }

  return {
    ...baseStyle,
    display: '-webkit-box',
    whiteSpace: 'normal',
    WebkitBoxOrient: 'vertical' as const,
    WebkitLineClamp: String(normalizedLineClamp.value),
  }
})

// 检查 content 是否为 VNode
const isVNodeContent = computed(() => {
  const content = attrs.content
  return content && typeof content === 'object' && Object.prototype.hasOwnProperty.call(content, 'type')
})

// 创建一个动态组件来渲染 VNode
const dynamicComponent = computed(() => {
  const content = attrs.content
  if (isVNodeContent.value) {
    return {
      render: () => content,
    }
  }
  return null
})

const textRef = ref<HTMLElement>()
const isDisabled = ref(true)
const handleDisabled = computed<boolean>(() => {
  if (attrs.disabled) {
    return Boolean(attrs.disabled)
  }
  if (!attrs.content && !slots.content) {
    return true
  }
  if (slots.default || slots.trigger) {
    return false
  }
  return isDisabled.value
})

const measureOverflow = () => {
  if (!mergedProps.value.showSlot || slots.default) return
  const tag = textRef.value
  if (!tag) return

  const isWidthOverflow = tag.scrollWidth > tag.clientWidth
  const isHeightOverflow = isMultiLineClamp.value && tag.scrollHeight > tag.clientHeight
  isDisabled.value = !isWidthOverflow && !isHeightOverflow
}

let resizeObserver: ResizeObserver | undefined

onMounted(() => {
  nextTick(() => {
    measureOverflow()
    if (typeof ResizeObserver === 'undefined' || !textRef.value) return
    resizeObserver = new ResizeObserver(measureOverflow)
    resizeObserver.observe(textRef.value)
  })
})
onUpdated(() => nextTick(measureOverflow))
onBeforeUnmount(() => resizeObserver?.disconnect())
const emits = defineEmits(['click'])
function contentClick() {
  emits('click')
}
</script>
<style lang="scss" scoped>
.s-tooltip-box__text {
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
}

.s-tooltip-box__text--multiline {
  text-overflow: initial;
}

.s-tooltip-box__text--custom-trigger {
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  flex: 0 0 auto;
}

.s-tooltip-box__text:has(.el-button) + :deep(.el-button),
.el-button + .s-tooltip-box__text :deep(.el-button),
.s-tooltip-box__text:has(.el-button) + .s-tooltip-box__text:has(.el-button) {
  margin-left: 12px !important;
}
</style>
