<script setup lang="ts">
import { computed, nextTick, ref, useAttrs } from 'vue'
import type { CSSProperties } from 'vue'
import type { ElTooltipProps } from 'element-plus'
import { Icon as IconifyIcon } from '@iconify/vue'
import { processWidth } from '@sybz-components/utils'
import SSvg from '@/components/svg'
import SImage from '@/components/image'
import {
  isElementPlusIconName,
  isEmojiIcon,
  isIconifyIconName,
  isRemoteIconUrl,
  resolveIconValue,
} from '@/components/utils/icon'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { resolveStyleColor, useStyleProps } from '@/hooks/useStyleProps'
import type {
  SIconSpin,
  SIconCursor,
  SIconSource,
  SIconType,
  SIconVariant,
  SIconValue,
  SybzComponentTheme,
} from '@/types/component-props'

defineOptions({
  name: 'SIcon',
})
interface IconProps {
  /** 无限旋转：true 使用 2000ms，数字为每圈毫秒数，也可配置对象；默认 false */
  spin?: SIconSpin
  icon?: SIconValue
  color?: string
  size?: string | number
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  cursor?: SIconCursor
  hoverAnimation?: boolean
  preview?: boolean
  highlight?: boolean
  link?: boolean
  href?: string
  target?: '_blank' | '_parent' | '_self' | '_top'
  shadow?: 'always' | 'never' | 'hover'
  disabled?: boolean
  theme?: SybzComponentTheme
  source?: SIconSource
  type?: SIconType
  variant?: SIconVariant
  attrs?: Record<string, any>
  /** 透传给内部 tooltip 的属性，例如 showAfter、placement、effect */
  tooltipAttrs?: Record<string, any>
  dangerouslyUseHTMLString?: boolean
  rotate?: string | number
}

const props = withDefaults(defineProps<IconProps>(), {
  spin: undefined,
  color: undefined,
  size: '16px', // 1em, 10px 10, 100%,
  width: undefined,
  height: undefined,
  cursor: 'pointer',
  hoverAnimation: false,
  preview: false,
  highlight: false,
  link: false,
  href: '',
  target: '_self',
  shadow: 'never',
  disabled: false,
  theme: 'default',
  source: 'auto',
  type: 'default',
  variant: 'plain',
  attrs: () => ({}),
  tooltipAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  rotate: '',
})
const mergedProps = useGlobalComponentConfig('icon', props)
const tooltipRawAttrs = useAttrs()
const contentRef = ref<HTMLElement>()
const previewImageRef = ref<InstanceType<typeof SImage>>()
const previewSrc = ref('')
const { style } = useStyleProps()
const dimensionStyle = computed<CSSProperties>(() => {
  const { width, height } = mergedProps.value
  const hasWidth = width !== undefined && width !== null && width !== ''
  const hasHeight = height !== undefined && height !== null && height !== ''
  if (!hasWidth && !hasHeight) return {}

  return {
    width: hasWidth ? processWidth(width, true) : 'auto',
    height: hasHeight ? processWidth(height, true) : 'auto',
    // 百分比只用于指定的一边，另一边由宽高比计算，避免相对父容器的不同边取值。
    aspectRatio: hasWidth && hasHeight ? 'auto' : '1',
    boxSizing: 'border-box',
    flexShrink: 0,
    minWidth: 0,
    minHeight: 0,
  }
})
const emits = defineEmits(['click'])
function handleClick($event) {
  if (mergedProps.value.disabled) {
    $event.preventDefault()
    return
  }
  emits('click', $event)
  if (mergedProps.value.preview) {
    $event.preventDefault()
    showPreview()
  }
}
function showPreview() {
  if (isRemoteImage.value) previewSrc.value = String(mergedProps.value.icon)
  else {
    const svg = contentRef.value?.querySelector('svg')
    if (!svg) return
    const copy = svg.cloneNode(true) as SVGElement
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    copy.setAttribute('width', svg.getAttribute('width') || '256')
    copy.setAttribute('height', svg.getAttribute('height') || '256')
    copy.style.color = getComputedStyle(svg).color
    previewSrc.value = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  }
  nextTick(() => previewImageRef.value?.showPreview())
}
const parseColor = computed(() => {
  if (mergedProps.value.disabled) return 'var(--el-disabled-text-color)'
  let color: string | undefined
  if (mergedProps.value.color) color = resolveStyleColor(mergedProps.value.color, mergedProps.value.theme)
  else if (!mergedProps.value.type || (mergedProps.value.type === 'default' && mergedProps.value.variant === 'plain')) {
    color = undefined
  } else if (mergedProps.value.type === 'default') color = 'var(--s-icon-color)'
  else if (mergedProps.value.variant === 'solid') color = 'var(--el-color-white)'
  else color = 'var(--s-icon-color)'

  return mergedProps.value.link ? `var(--s-icon-link-current-color, ${color || 'inherit'})` : color
})

const spinStyle = computed<CSSProperties | undefined>(() => {
  const spin = mergedProps.value.spin
  if (spin === false || spin === undefined) return undefined
  const options = typeof spin === 'object' ? spin : { duration: typeof spin === 'number' ? spin : 2000 }
  const duration = options.duration ?? 2000
  return {
    animationDuration: `${Number.isFinite(duration) && duration > 0 ? duration : 2000}ms`,
    animationTimingFunction: options.timingFunction || 'linear',
    animationDirection: options.direction || 'normal',
  }
})

const isRemoteImage = computed(() => {
  if (mergedProps.value.source === 'url') return typeof mergedProps.value.icon === 'string'
  if (mergedProps.value.source !== 'auto' || typeof mergedProps.value.icon !== 'string') return false
  return isRemoteIconUrl(mergedProps.value.icon)
})

const isIconify = computed(() => {
  if (mergedProps.value.source === 'iconify') return true
  if (mergedProps.value.source !== 'auto' || typeof mergedProps.value.icon !== 'string') return false
  return isIconifyIconName(mergedProps.value.icon)
})

const isCssClass = computed(
  () =>
    typeof mergedProps.value.icon === 'string' &&
    (mergedProps.value.source === 'css' ||
      (mergedProps.value.source === 'auto' && !isElementPlusIconName(mergedProps.value.icon))),
)

const isEmoji = computed(
  () =>
    mergedProps.value.source === 'auto' &&
    typeof mergedProps.value.icon === 'string' &&
    isEmojiIcon(mergedProps.value.icon),
)

const resolvedIcon = computed(() => resolveIconValue(mergedProps.value.icon))

/**
 * 高亮只在“默认色 + 矢量图标”时改成主题色；
 * 语义色图标要保留自己的颜色（warning 还是 warning、danger 还是 danger），
 * 图片和 Emoji 靠 color 改不动，同样走同色系加深。
 */
const isHighlightColorMode = computed(
  () => (!mergedProps.value.type || mergedProps.value.type === 'default') && !isRemoteImage.value && !isEmoji.value,
)

const iconClasses = computed(() => [
  mergedProps.value.theme !== 'default' && `s-icon--${mergedProps.value.theme}`,
  mergedProps.value.type && `s-icon--${mergedProps.value.type}`,
  mergedProps.value.type && `s-icon--${mergedProps.value.variant}`,
  mergedProps.value.hoverAnimation && 's-icon--hover-animation',
  mergedProps.value.highlight && !mergedProps.value.link && 's-icon--highlight',
  mergedProps.value.link && 's-icon--link',
  mergedProps.value.highlight && !mergedProps.value.link && isHighlightColorMode.value && 's-icon--highlight-color',
  mergedProps.value.shadow === 'always' && 's-icon--shadow-always',
  mergedProps.value.shadow === 'hover' && 's-icon--shadow-hover',
  mergedProps.value.disabled && 's-icon__not-allowed',
])

const parseRotate = computed(() => {
  const rotate = mergedProps.value.rotate
  const processedRotate = processWidth(rotate, true)

  if (processedRotate.endsWith('px')) return `${processedRotate.slice(0, -2)}deg`
  if (typeof rotate === 'string' && /^-?(?:\d+\.?\d*|\.\d+)(?:deg|grad|rad|turn)$/.test(rotate)) return rotate
  return ''
})

const resolvedTooltipAttrs = computed<Partial<ElTooltipProps> & Record<string, any>>(() => {
  const attrs = { ...tooltipRawAttrs, ...mergedProps.value.tooltipAttrs }
  delete attrs.dangerouslyUseHTMLString
  const htmlStringEnabled = mergedProps.value.dangerouslyUseHTMLString

  return {
    ...attrs,
    rawContent: Boolean(htmlStringEnabled || attrs.rawContent || attrs['raw-content']),
  }
})
</script>

<template>
  <component
    :is="mergedProps.href ? 'a' : 'i'"
    class="el-icon s-icon"
    :class="iconClasses"
    :href="mergedProps.href && !mergedProps.disabled ? mergedProps.href : undefined"
    :target="mergedProps.href && !mergedProps.disabled ? mergedProps.target : undefined"
    :rel="mergedProps.href && mergedProps.target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-label="mergedProps.href ? String(resolvedTooltipAttrs.content || mergedProps.icon || '打开链接') : undefined"
    :aria-disabled="mergedProps.disabled ? true : undefined"
    :style="[
      {
        fontSize: processWidth(mergedProps.size, true),
        '--color': parseColor,
        color: parseColor,
        ...dimensionStyle,
        cursor: mergedProps.disabled ? 'not-allowed' : mergedProps.cursor,
        transform: parseRotate ? `rotate(${parseRotate})` : undefined,
      },
      style,
    ]"
    @click="handleClick"
  >
    <el-tooltip :disabled="!resolvedTooltipAttrs.content" v-bind="resolvedTooltipAttrs">
      <span
        ref="contentRef"
        class="s-icon__content"
        :class="{ 's-icon__content--spinning': spinStyle }"
        :style="spinStyle"
      >
        <slot v-if="$slots.default"></slot>
        <!-- 仅在默认插槽为空时渲染图标 -->
        <template v-else>
          <img
            v-if="isRemoteImage"
            v-bind="mergedProps.attrs"
            class="s-icon__image"
            :src="String(mergedProps.icon)"
            :alt="String(mergedProps.attrs.alt || '')"
          />
          <span v-else-if="isEmoji" v-bind="mergedProps.attrs" class="s-icon__emoji" aria-hidden="true">
            {{ mergedProps.icon }}
          </span>
          <s-svg
            v-else-if="mergedProps.source === 'svg' && typeof mergedProps.icon === 'string'"
            v-bind="mergedProps.attrs"
            :icon="mergedProps.icon"
          ></s-svg>
          <iconify-icon
            v-else-if="isIconify"
            v-bind="mergedProps.attrs"
            :icon="String(mergedProps.icon)"
            aria-hidden="true"
          />
          <!-- 未匹配到内置图标时，按 CSS 图标类名兜底，兼容 Font Awesome 等图标库。 -->
          <i
            v-else-if="isCssClass"
            v-bind="mergedProps.attrs"
            :class="[String(mergedProps.icon), mergedProps.attrs.class]"
            aria-hidden="true"
          ></i>
          <component :is="resolvedIcon" v-else v-bind="mergedProps.attrs"></component>
        </template>
      </span>
    </el-tooltip>
    <s-image
      v-if="mergedProps.preview && previewSrc"
      ref="previewImageRef"
      class="s-icon__preview-source"
      :src="previewSrc"
      preview
      preview-teleported
    />
  </component>
</template>

<style scoped lang="scss">
.s-icon {
  position: relative;
  top: 0;
  transition:
    top 0.2s ease,
    box-shadow 0.2s ease;

  &--link:not(.s-icon__not-allowed) {
    transition:
      top 0.2s ease,
      color 0.2s ease,
      box-shadow 0.2s ease;

    &:hover {
      --s-icon-link-current-color: var(--s-icon-link-hover-color, var(--s-sybz-primary-hover));
    }

    &.s-icon--primary:hover {
      --s-icon-link-current-color: var(--s-icon-link-hover-color, var(--el-color-primary-light-3));
    }

    @each $type in success, warning, danger, info {
      &.s-icon--#{$type}:hover {
        --s-icon-link-current-color: var(--s-icon-link-hover-color, var(--el-color-#{$type}-light-3));
      }
    }
  }

  // 鼠标移入高亮：只改线条，不动背景、圆角和尺寸。
  &--highlight:not(.s-icon__not-allowed) {
    transition:
      top 0.2s ease,
      color 0.2s ease,
      filter 0.2s ease,
      box-shadow 0.2s ease;

    // 语义色图标和图片 / Emoji：保持自己的颜色，同色系加深一档。
    &:hover {
      filter: var(--s-icon-hover-filter, brightness(0.85));
    }

    // 默认色矢量图标：线条变成主题色，类似把 type 从 default 换成 primary。
    &.s-icon--highlight-color:hover {
      --s-icon-color: var(--s-icon-hover-color, var(--s-gl-primary, var(--el-color-primary)));
      color: var(--s-icon-hover-color, var(--s-gl-primary, var(--el-color-primary)));
      filter: none;
    }
  }

  &--shadow-always {
    box-shadow: var(--s-icon-shadow, var(--el-box-shadow-light));
  }

  &--shadow-hover:not(.s-icon__not-allowed):hover {
    box-shadow: var(--s-icon-shadow, var(--el-box-shadow-light));
  }

  &--hover-animation:not(.s-icon__not-allowed):hover {
    top: -2px;
  }

  &--light,
  &--solid {
    box-sizing: content-box;
    padding: 4px;
    border-radius: 8px;
  }

  &--light {
    background-color: var(--s-icon-light-bg);
  }

  &--solid {
    background-color: var(--s-icon-solid-bg);
    border: 1px solid var(--s-icon-solid-border);
  }

  &--default {
    --s-icon-color: var(--el-text-color-regular);
    --s-icon-light-bg: var(--el-fill-color-light);
    --s-icon-solid-bg: var(--el-bg-color);
    --s-icon-solid-border: var(--el-border-color);
  }

  @each $type in primary, success, warning, danger, info {
    &--#{$type} {
      --s-icon-color: var(--el-color-#{$type});
      --s-icon-light-bg: var(--el-color-#{$type}-light-9);
      --s-icon-solid-bg: var(--el-color-#{$type});
      --s-icon-solid-border: var(--el-color-#{$type});
    }
  }

  :deep(.iconify) {
    display: block;
  }

  &__image {
    display: block;
    width: 1em;
    height: 1em;
    object-fit: contain;
  }

  &__emoji {
    display: block;
    font-size: 1em;
    line-height: 1;
  }
}
.s-icon__not-allowed {
  cursor: not-allowed;
}
.s-icon__preview-source {
  display: none;
}
.s-icon__content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
.s-icon__content--spinning {
  animation: s-icon-rotating 2s linear infinite;
}
@keyframes s-icon-rotating {
  to {
    transform: rotate(360deg);
  }
}
a.s-icon {
  text-decoration: none;
}
.s-icon + .s-icon {
  margin-left: 8px;
}
</style>
