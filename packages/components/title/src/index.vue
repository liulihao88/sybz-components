<template>
  <div class="s-title" :class="titleClass" :style="[titleStyle, style]" v-bind="$attrs">
    <div class="s-title__top" :class="parseClass">
      <div
        class="s-title__main"
        :class="{ 's-title__main--has-sub-title': !!($slots['sub-title'] || mergedProps.subTitle) }"
        :style="{ marginLeft: mergedProps.inner ? '8px' : 0 }"
      >
        <span v-if="hasIcon" class="s-title__slot-icon-wrapper">
          <slot name="icon">
            <s-icon
              v-if="mergedProps.icon || mergedProps.iconAttrs.icon"
              class="s-title__prop-icon"
              :icon="mergedProps.icon"
              size="var(--s-title-icon-size, 14px)"
              cursor="default"
              v-bind="mergedProps.iconAttrs"
            />
            <span v-else-if="isThemeIcon" class="s-title__theme-icon" aria-hidden="true"></span>
            <svg
              v-else-if="mergedProps.type === 'icon'"
              class="s-title__default-icon"
              viewBox="0 0 1024 1024"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M800.512 474.944h-377.6a24.256 24.256 0 0 0-24.32 24.32c0 13.504 10.816 24.32 24.32 24.32h377.6c13.504 0 24.32-10.816 24.32-24.32a24.576 24.576 0 0 0-24.32-24.32z m-377.6 203.776a24.256 24.256 0 0 0-24.32 24.32c0 13.504 10.816 24.32 24.32 24.32h377.6c13.504 0 24.32-10.816 24.32-24.32a24.576 24.576 0 0 0-24.32-24.32h-377.6z"
              />
              <path
                fill="currentColor"
                d="M928.064 209.6h-252.736l-5.376-15.68c-37.824-104.832-110.272-129.728-164.288-132.416h-409.728a62.592 62.592 0 0 0-62.72 62.144v776.704c0 34.048 28.096 62.144 62.72 62.144h832.128a62.72 62.72 0 0 0 62.72-62.144v-628.608a62.272 62.272 0 0 0-62.72-62.144z m-848.384-56.256c0-48.128 17.856-41.6 90.816-41.6h261.056c110.784 0 139.456 23.808 160.512 61.056l15.68 36.736h-528.064v-56.192z m773.248 759.424H170.496c-74.56 0-86.464-5.952-86.464-85.952v-566.464h784.576c78.912 0 70.784 30.784 70.784 85.952v492.928c0.064 72.448-25.344 73.536-86.464 73.536z"
              />
              <path
                fill="currentColor"
                d="M196.992 536.576h78.912v-78.912h-78.912v78.912z m0 205.952h78.912v-78.912h-78.912v78.912z"
              />
            </svg>
          </slot>
        </span>
        <div class="s-title__body">
          <div class="s-title__title-row">
            <component :is="mergedProps.tag" class="s-title__text" v-bind="titleA11yAttrs">
              <slot name="title">
                <s-tooltip
                  v-if="hasRichTitle"
                  :content="plainTitle"
                  :disabled="!mergedProps.showTooltip"
                  v-bind="mergedProps.tooltipAttrs"
                >
                  <SafeHtml :html="mergedProps.title" :theme="mergedProps.theme" />
                </s-tooltip>
                <s-tooltip
                  v-else
                  :content="mergedProps.title"
                  :disabled="!mergedProps.showTooltip"
                  v-bind="mergedProps.tooltipAttrs"
                />
              </slot>
            </component>
            <FieldTip
              v-if="mergedProps.content"
              :content="mergedProps.content"
              :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
              :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
              :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
            />
            <span
              v-if="$slots.append || mergedProps.append"
              class="s-title__append"
              v-bind="normalizedAppendAttrs"
              :style="appendStyle"
            >
              <slot name="append">
                <RichTextContent
                  v-if="mergedProps.dangerouslyUseHTMLString"
                  :html="mergedProps.append"
                  :theme="mergedProps.theme"
                />
                <template v-else>{{ mergedProps.append }}</template>
              </slot>
            </span>
            <span v-if="$slots.default" class="s-title__content">
              <slot></slot>
            </span>
          </div>
          <span
            v-if="$slots['sub-title'] || mergedProps.subTitle"
            class="s-title__subTitle"
            v-bind="normalizedSubTitleAttrs"
            :style="subTitleStyle"
          >
            <slot name="sub-title">
              <SafeHtml
                v-if="mergedProps.dangerouslyUseHTMLString"
                :html="mergedProps.subTitle"
                :theme="mergedProps.theme"
              />
              <template v-else>{{ mergedProps.subTitle }}</template>
            </slot>
          </span>
        </div>
      </div>
      <div v-if="$slots.extra || mergedProps.extra" class="s-title__slot-extra-wrapper">
        <slot name="extra">{{ mergedProps.extra }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { isSybzTheme } from '../../../utils/src/theme'
import type { SFieldTipContentProps, SIconProps, SIconValue, SybzComponentTheme } from '../../../types/component-props'
import { computed, type CSSProperties, useSlots } from 'vue'
import { processWidth } from '@sybz-components/utils'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import SIcon from '@/components/icon/src/index.vue'
import STooltip from '@/components/tooltip/src/index.vue'
import RichTextContent from '@/components/utils/RichTextContent.vue'
import SafeHtml from '@/components/utils/SafeHtml.vue'
import FieldTip from '../../common/FieldTip.vue'

defineOptions({
  name: 'STitle',
})
defineSlots<{
  default?: () => any
  title?: () => any
  icon?: () => any
  append?: () => any
  'sub-title'?: () => any
  extra?: () => any
}>()
type TitleSize = 'small' | 'default' | 'large'
type TitleType = '' | 'simple' | 'icon' | 'form'
type TitleTag = 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
interface TitleProps extends SFieldTipContentProps {
  title?: string
  icon?: SIconValue
  iconAttrs?: SIconProps & Record<string, any>
  extra?: string
  append?: string
  appendAttrs?: Record<string, any>
  size?: TitleSize
  fs?: string | number
  subTitle?: string
  subTitleAttrs?: Record<string, any>
  showTooltip?: boolean
  /** 标题溢出提示的 tooltip 属性 */
  tooltipAttrs?: Record<string, any>
  dangerouslyUseHTMLString?: boolean
  inner?: boolean
  gap?: string | number
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  type?: TitleType
  theme?: SybzComponentTheme
  tag?: TitleTag
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

const titleSizeMap: Record<TitleSize, Record<string, string>> = {
  small: {
    '--s-title-font-size': '14px',
    '--s-title-sub-title-font-size': '12px',
    '--s-title-icon-size': '12px',
    '--s-title-bar-height': '14px',
    '--s-title-min-height': '24px',
    '--s-title-gap': '6px',
  },
  default: {
    '--s-title-font-size': '16px',
    '--s-title-sub-title-font-size': '14px',
    '--s-title-icon-size': '14px',
    '--s-title-bar-height': '16px',
    '--s-title-min-height': '28px',
    '--s-title-gap': '8px',
  },
  large: {
    '--s-title-font-size': '18px',
    '--s-title-sub-title-font-size': '14px',
    '--s-title-icon-size': '18px',
    '--s-title-bar-height': '18px',
    '--s-title-min-height': '34px',
    '--s-title-gap': '10px',
  },
}

const props = withDefaults(defineProps<TitleProps>(), {
  title: '',
  icon: '',
  iconAttrs: () => ({}),
  extra: '',
  append: '',
  appendAttrs: () => ({}),
  size: 'default',
  // 本地开发. 用来对文件命名. 可以快速定位到文件的名字
  subTitle: '',
  subTitleAttrs: () => ({}),
  showTooltip: true,
  tooltipAttrs: () => ({}),
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  inner: false,
  gap: '',
  width: '',
  height: '',
  type: '',
  theme: 'default',
  tag: 'div',
  level: 3,
})
const mergedProps = useGlobalComponentConfig('title', props)
const hasRichTitle = computed(
  () => mergedProps.value.dangerouslyUseHTMLString && /<\/?[a-z][^>]*>/i.test(mergedProps.value.title),
)
const plainTitle = computed(() => mergedProps.value.title.replace(/<[^>]*>/g, ''))
const slots = useSlots()
const { style } = useStyleProps()
const normalizedSubTitleAttrs = computed(() => {
  const { fontSize: _fontSize, style: _style, ...attrs } = mergedProps.value.subTitleAttrs
  return attrs
})
const normalizedAppendAttrs = computed(() => {
  const { fontSize: _fontSize, style: _style, ...attrs } = mergedProps.value.appendAttrs
  return attrs
})
const subTitleStyle = computed(() => [
  mergedProps.value.subTitleAttrs.style,
  mergedProps.value.subTitleAttrs.fontSize == null
    ? undefined
    : { fontSize: processWidth(mergedProps.value.subTitleAttrs.fontSize, true) },
])
const appendStyle = computed(() => [
  mergedProps.value.appendAttrs.style,
  mergedProps.value.appendAttrs.fontSize == null
    ? undefined
    : { fontSize: processWidth(mergedProps.value.appendAttrs.fontSize, true) },
])

const titleStyle = computed(() => {
  const { size, fs, gap, width, height } = mergedProps.value
  const style: CSSProperties = {}

  if (width) {
    style.width = processWidth(width, true)
  }
  if (height) {
    style.height = processWidth(height, true)
  }

  if (size) {
    Object.assign(style, titleSizeMap[size])
  }
  if (fs !== undefined) {
    const fontSize =
      typeof fs === 'string' && fs in titleSizeMap
        ? titleSizeMap[fs as TitleSize]['--s-title-font-size']
        : processWidth(fs, true)
    if (fontSize) {
      style['--s-title-font-size'] = fontSize
      style['--s-title-bar-height'] = fontSize
    }
  }
  if (gap) {
    style['--s-title-gap'] = processWidth(gap, true)
  }

  return style
})

const parseClass = computed(() => {
  let type = mergedProps.value.type
  if (slots.icon || mergedProps.value.icon || mergedProps.value.iconAttrs.icon) {
    return 's-title__top-simple-left'
  }
  if (type === 'simple' || type === 'icon') {
    return 's-title__top-simple-left'
  }
  if (type === 'form') {
    return 's-title__form-left'
  }
  return 's-title__top-left'
})

const titleClass = computed(() => ({
  's-title--chenghua': mergedProps.value.theme === 'chenghua',
  's-title--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-title--sybz': mergedProps.value.theme === 'sybz',
  [`s-title--size-${mergedProps.value.size}`]: !!mergedProps.value.size,
}))
const titleA11yAttrs = computed(() => {
  if (/^h[1-6]$/.test(mergedProps.value.tag)) return {}

  return {
    role: 'heading',
    'aria-level': mergedProps.value.level,
  }
})
const isThemeIcon = computed(() => {
  return isSybzTheme(mergedProps.value.theme) && mergedProps.value.type === 'icon'
})
const hasIcon = computed(() => {
  return (
    !!slots.icon || !!mergedProps.value.icon || !!mergedProps.value.iconAttrs.icon || mergedProps.value.type === 'icon'
  )
})
</script>

<style scoped lang="scss">
.s-title {
  position: relative;
  box-sizing: border-box;
  font-weight: 600;
  .s-title__main {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--s-title-gap, 8px);
    min-width: 0;
  }
  .s-title__main--has-sub-title {
    align-items: flex-start;
    // 有副标题时整块变高，图标要和主标题同一水平线：按主标题行高居中
    .s-title__slot-icon-wrapper {
      height: 1lh;
    }
  }
  .s-title__body {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .s-title__title-row {
    display: flex;
    align-items: center;
    gap: var(--s-title-gap, 8px);
    min-width: 0;
  }
  .s-title__text {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 100%;
    margin: 0;
    overflow: hidden;
    color: inherit;
    font: inherit;
    letter-spacing: 0;
    line-height: inherit;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .s-title__top {
    display: flex;
    align-items: center;
    color: var(--el-text-color-primary);
    font-size: var(--s-title-font-size, 16px);
    gap: var(--s-title-gap, 8px);
    justify-content: space-between;
    .s-title__slot-icon-wrapper {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      color: currentColor;
    }
    .s-title__default-icon {
      width: var(--s-title-icon-size, 14px);
      height: var(--s-title-icon-size, 14px);
      display: block;
    }
    .s-title__slot-extra-wrapper {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      justify-content: flex-end;
      min-width: 0;
      text-align: right;
    }
  }

  .s-title__form-left {
    padding: 0 0 8px;
    margin: 0 0 16px;
    font-weight: 800;
    width: 100%;
  }

  .s-title__top-simple-left {
    width: 100%;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    display: flex;
    gap: 0;
  }
  .s-title__top-left {
    width: 100%;
    align-items: center;
    position: relative;
    box-sizing: border-box;
    display: flex;
    gap: 0;
    // 竖条挂在主内容上，有副标题时随副标题一起撑满整个标题块
    .s-title__main::before {
      position: static;
      display: block;
      flex: 0 0 3px;
      content: '';
      width: 3px;
      height: var(--s-title-bar-height, 16px);
      letter-spacing: 0;
      background-color: var(--lc, var(--blue)); // 左侧的竖条颜色
    }
    .s-title__main--has-sub-title::before {
      align-self: stretch;
      height: auto;
    }
  }
  .s-title__content {
    display: inline-flex;
    flex: 0 1 auto;
    align-items: center;
    min-width: 0;
    font-weight: 400;
  }
  .s-title__append {
    column-gap: 4px;
  }
  .s-title__subTitle,
  .s-title__append {
    display: inline-flex;
    align-items: center;
    min-width: 0;
    margin-right: 0;
    overflow: hidden;
    font-size: var(--s-title-sub-title-font-size, 14px);
    font-weight: 400;
    color: var(--el-text-color-secondary);
    letter-spacing: 0;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
