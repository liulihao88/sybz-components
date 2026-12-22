<template>
  <el-descriptions
    ref="descriptionsRef"
    v-bind="{ border: true, ...$attrs }"
    :style="[descriptionsStyle, style]"
    :column="descriptionColumn"
    :size="mergedProps.size"
    :label-width="labelWidth2"
    class="s-descriptions"
    :class="descriptionsClass"
  >
    <slot>
      <el-descriptions-item
        v-for="(option, index) in mergedProps.options ?? []"
        :key="index"
        v-bind="getItemAttrs(option, index)"
      >
        <template #label>
          <template v-if="option.labelRender">
            <descriptions-render :render="option.labelRender" :context="getRenderProps(option, index)" />
          </template>
          <template v-else-if="option.labelSlot">
            <slot
              :name="option.labelSlot"
              :option="option"
              :label="parseLabel(option)"
              :value="parseValue(option, index)"
              :index="index"
            ></slot>
          </template>
          <template v-else-if="mergedProps.customLabel">
            <descriptions-render :render="mergedProps.customLabel" :context="getRenderProps(option, index)" />
          </template>
          <template v-else-if="!isShowAll(option)">
            <s-tooltip :content="parseLabel(option)" v-bind="getTooltipAttrs(option)"></s-tooltip>
          </template>
          <template v-else>
            {{ parseLabel(option) }}
          </template>
        </template>

        <template v-if="option.render">
          <descriptions-render :render="option.render" :context="getRenderProps(option, index)" />
        </template>
        <template v-else-if="option.valueSlot">
          <slot
            :name="option.valueSlot"
            :option="option"
            :label="parseLabel(option)"
            :value="parseValue(option, index)"
            :index="index"
          ></slot>
        </template>
        <template v-else-if="mergedProps.customValue">
          <descriptions-render :render="mergedProps.customValue" :context="getRenderProps(option, index)" />
        </template>
        <template v-else>
          <template v-if="isShowAll(option)">
            <descriptions-render
              v-if="isRenderableContent(getValueContent(option, index))"
              :render="() => getValueContent(option, index)"
              :context="getRenderProps(option, index)"
            />
            <template v-else>
              {{ getTooltipContent(option, index) }}
            </template>
          </template>
          <descriptions-render
            v-else-if="isRenderableContent(getValueContent(option, index))"
            :render="() => getValueContent(option, index)"
            :context="getRenderProps(option, index)"
          />
          <s-tooltip
            v-else
            class="s-descriptions__tooltip"
            :content="getTooltipContent(option, index)"
            v-bind="getTooltipAttrs(option)"
          ></s-tooltip>
        </template>
      </el-descriptions-item>
    </slot>
  </el-descriptions>
</template>

<script setup lang="ts">
import type { SybzComponentSize, SybzComponentTheme } from '../../../types/component-props'
import { computed, defineComponent, isVNode, nextTick, onBeforeUnmount, onMounted, ref, useAttrs, watch } from 'vue'
import { ElDescriptions, ElDescriptionsItem } from 'element-plus'
import { processWidth } from '@sybz-components/utils'
import STooltip from '@/components/tooltip/src/index.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { ComponentPublicInstance, PropType, VNodeChild } from 'vue'

defineOptions({
  name: 'SDescriptions',
})

const attrs = useAttrs()

type DescriptionsProps = {
  options: ItemOptions[]
  theme?: SybzComponentTheme
  size?: SybzComponentSize
  /** 每行描述项数量，默认 3；移动端未指定时默认 1 */
  column?: number
  width?: string | number | boolean
  w?: string | number | boolean
  labelWidth?: any
  showAll?: boolean
  label?: string
  value?: string
  customLabel?: (context: RenderContext) => VNodeChild
  customValue?: (context: RenderContext) => VNodeChild
  tooltipAttrs?: Record<string, any>
}

type ItemOptions = {
  [key: string]: any
  label?: string
  value?: any
  column?: number
  showAll?: boolean
  labelSlot?: string
  valueSlot?: string
  labelRender?: (context: RenderContext) => VNodeChild
  render?: (context: RenderContext) => VNodeChild
  filter?: (context: FilterContext) => any
  attrs?: Record<string, any>
  tooltipAttrs?: Record<string, any>
}

type FilterContext = {
  option: ItemOptions
  index: number
  value: any
  label: any
}

type RenderContext = FilterContext

const DescriptionsRender = defineComponent({
  name: 'SDescriptionsRender',
  props: {
    render: {
      type: Function as PropType<(context: RenderContext) => VNodeChild>,
      required: true,
    },
    context: {
      type: Object as PropType<RenderContext>,
      required: true,
    },
  },
  setup(props) {
    return () => props.render(props.context)
  },
})

const props = withDefaults(defineProps<DescriptionsProps>(), {
  theme: 'default',
  size: 'default',
  labelWidth: 'auto',
  showAll: false,
  label: 'label',
  value: 'value',
})
const mergedProps = useGlobalComponentConfig('descriptions', props)
const { isMobile } = useMobile()
const { style } = useStyleProps()

const getTooltipAttrs = (option: ItemOptions) => ({
  ...(mergedProps.value.tooltipAttrs ?? {}),
  ...(option.tooltipAttrs ?? {}),
})

const isShowAll = (option: ItemOptions) => option.showAll ?? mergedProps.value.showAll

const getOptionField = (option: ItemOptions, key: string, fallbackKey: string) => {
  if (Object.prototype.hasOwnProperty.call(option, key)) {
    return option[key]
  }
  return option[fallbackKey]
}

const parseLabel = (option: ItemOptions) => getOptionField(option, mergedProps.value.label || 'label', 'label') ?? ''

const getRawValue = (option: ItemOptions) => getOptionField(option, mergedProps.value.value || 'value', 'value')

const getFilterContext = (option: ItemOptions, index: number): FilterContext => {
  return {
    option,
    index,
    value: getRawValue(option),
    label: parseLabel(option),
  }
}

const parseValue = (option: ItemOptions, index: number) => {
  const value = getRawValue(option)
  if (option.filter) {
    return option.filter(getFilterContext(option, index))
  } else {
    return value
  }
}

const getRenderOption = (option: ItemOptions, index: number) => ({
  ...option,
  label: parseLabel(option),
  value: parseValue(option, index),
})

const getRenderProps = (option: ItemOptions, index: number): RenderContext => {
  const renderOption = getRenderOption(option, index)

  return {
    option: renderOption,
    value: renderOption.value,
    label: renderOption.label,
    index,
  }
}

const descriptionsRef = ref<ComponentPublicInstance | null>(null)
const autoLabelWidth = ref('auto')
let measureCanvas: HTMLCanvasElement | undefined

// 标签额外宽度补偿值，兜底左右 padding 24px
const LABEL_EXTRA_WIDTH = 24
const LABEL_SAFE_WIDTH = 8
const VALUE_MIN_WIDTH = 100
let descriptionsResizeObserver: ResizeObserver | undefined

const isAutoLabelWidth = computed(
  () =>
    mergedProps.value.labelWidth === 'auto' ||
    mergedProps.value.labelWidth === '' ||
    mergedProps.value.labelWidth === undefined ||
    mergedProps.value.labelWidth === null,
)

const getDescriptionsElement = () => descriptionsRef.value?.$el as HTMLElement | undefined

const getMeasureContext = () => {
  if (typeof document === 'undefined') return null

  measureCanvas ??= document.createElement('canvas')
  return measureCanvas.getContext('2d')
}

const getLabelMeasureStyle = () => {
  if (typeof window === 'undefined') {
    return {
      font: '600 14px sans-serif',
      extraWidth: LABEL_EXTRA_WIDTH,
    }
  }

  const labelElement = getDescriptionsElement()?.querySelector<HTMLElement>('.el-descriptions__label')
  if (!labelElement) {
    return {
      font: '600 14px sans-serif',
      extraWidth: LABEL_EXTRA_WIDTH,
    }
  }

  const style = window.getComputedStyle(labelElement)
  const paddingLeft = Number.parseFloat(style.paddingLeft) || 0
  const paddingRight = Number.parseFloat(style.paddingRight) || 0

  return {
    font: style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
    extraWidth: paddingLeft + paddingRight || LABEL_EXTRA_WIDTH,
  }
}

const getRenderedCustomLabelWidth = () => {
  const labelElements = getDescriptionsElement()?.querySelectorAll<HTMLElement>('.el-descriptions__label')
  if (!labelElements?.length) return 0

  return (mergedProps.value.options ?? []).reduce((maxWidth, option, index) => {
    if (!option.labelRender && !option.labelSlot) return maxWidth

    return Math.max(maxWidth, labelElements[index]?.scrollWidth ?? 0)
  }, 0)
}

const updateAutoLabelWidth = async () => {
  if (!isAutoLabelWidth.value) return

  await nextTick()

  const context = getMeasureContext()
  if (!context) {
    autoLabelWidth.value = 'auto'
    return
  }

  const { font, extraWidth } = getLabelMeasureStyle()
  context.font = font

  const maxTextLabelWidth = (mergedProps.value.options ?? []).reduce((maxWidth, option) => {
    if (option.labelRender || option.labelSlot) return maxWidth

    const label = parseLabel(option)
    const labelWidth = context.measureText(label === null || label === undefined ? '' : String(label)).width
    return Math.max(maxWidth, labelWidth)
  }, 0)
  const measuredLabelWidth = Math.max(maxTextLabelWidth + extraWidth, getRenderedCustomLabelWidth()) + LABEL_SAFE_WIDTH
  const descriptionsWidth = getDescriptionsElement()?.clientWidth ?? 0
  const column = Math.max(Number(descriptionColumn.value) || 1, 1)
  const maxLabelWidth = descriptionsWidth
    ? Math.max(Math.floor(descriptionsWidth / column - VALUE_MIN_WIDTH), 0)
    : measuredLabelWidth
  const resolvedLabelWidth = Math.min(measuredLabelWidth, maxLabelWidth)

  autoLabelWidth.value = measuredLabelWidth ? `${Math.ceil(resolvedLabelWidth)}px` : 'auto'
}

const labelWidth2 = computed(() => {
  if (isAutoLabelWidth.value) {
    return autoLabelWidth.value
  }

  if (mergedProps.value.labelWidth && mergedProps.value.labelWidth !== 'auto') {
    return processWidth(mergedProps.value.labelWidth, true)
  }

  return 'auto'
})

const descriptionsSizeMap: Record<SybzComponentSize, Record<string, string>> = {
  small: {
    '--s-descriptions-cell-padding': '8px 10px',
    '--s-descriptions-cell-font-size': '12px',
  },
  default: {
    '--s-descriptions-cell-padding': '12px 14px',
    '--s-descriptions-cell-font-size': '14px',
  },
  large: {
    '--s-descriptions-cell-padding': '16px 18px',
    '--s-descriptions-cell-font-size': '16px',
  },
}

const descriptionsStyle = computed(() => {
  const width = processWidth(mergedProps.value.width, true)
  return {
    ...(descriptionsSizeMap[mergedProps.value.size ?? 'default'] ?? descriptionsSizeMap.default),
    ...(width ? { width } : undefined),
  }
})

const descriptionColumn = computed(() => mergedProps.value.column ?? (isMobile.value ? 1 : 3))

const itemColumns = computed(() => {
  const totalColumns = Math.max(Math.floor(Number(descriptionColumn.value)) || 1, 1)
  const columns: number[] = []
  let usedColumns = 0

  for (const option of mergedProps.value.options ?? []) {
    const configuredColumn = option.column ?? option.attrs?.span ?? 1
    const itemColumn = Math.min(Math.max(Math.floor(Number(configuredColumn)) || 1, 1), totalColumns)
    const remainingColumns = totalColumns - usedColumns

    if (usedColumns > 0 && itemColumn > remainingColumns) {
      columns[columns.length - 1] += remainingColumns
      usedColumns = 0
    }

    columns.push(itemColumn)
    usedColumns = (usedColumns + itemColumn) % totalColumns
  }

  return columns
})

const getItemAttrs = (option: ItemOptions, index: number) => ({
  ...option.attrs,
  span: itemColumns.value[index],
})

const parseContent = (value: any) => {
  if (typeof value === 'function') {
    return value()
  } else {
    return value
  }
}

const getValueContent = (option: ItemOptions, index: number) => parseContent(parseValue(option, index))

const isRenderableContent = (value: any) => {
  return isVNode(value) || (Array.isArray(value) && value.some((item) => isVNode(item)))
}

const getTooltipContent = (option: ItemOptions, index: number) => {
  const value = getValueContent(option, index)
  return value === null || value === undefined ? '' : String(value)
}

const getTextAlign = computed(() => {
  return attrs.direction === 'vertical' ? 'left' : 'right'
})

const descriptionsClass = computed(() => ({
  's-descriptions--chenghua': mergedProps.value.theme === 'chenghua',
  's-descriptions--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-descriptions--sybz': mergedProps.value.theme === 'sybz',
  's-is-mobile': isMobile.value,
  [`s-descriptions--size-${mergedProps.value.size}`]: !!mergedProps.value.size,
}))

watch(
  () => [mergedProps.value.options, mergedProps.value.label, mergedProps.value.labelWidth, descriptionColumn.value],
  updateAutoLabelWidth,
  {
    deep: true,
    flush: 'post',
  },
)

onMounted(() => {
  updateAutoLabelWidth()

  if (typeof ResizeObserver !== 'undefined') {
    descriptionsResizeObserver = new ResizeObserver(updateAutoLabelWidth)
    const descriptionsElement = getDescriptionsElement()
    if (descriptionsElement) descriptionsResizeObserver.observe(descriptionsElement)
  }

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(updateAutoLabelWidth)
  }
})

onBeforeUnmount(() => descriptionsResizeObserver?.disconnect())
</script>

<style scoped lang="scss">
.s-descriptions__tooltip {
  width: 100%;
}

.s-descriptions {
  :deep(.el-descriptions__body),
  :deep(.el-descriptions__table) {
    table-layout: fixed;
    .el-descriptions__table:not(.is-bordered) .el-descriptions__cell {
      display: flex;
    }
  }

  :deep(.el-descriptions__table) tr:has(td.is-bordered) {
    display: flex;
  }

  :deep(.el-descriptions__body .el-descriptions__table .el-descriptions__cell) {
    font-size: var(--s-descriptions-cell-font-size, 14px);
  }

  :deep(.el-descriptions__body .el-descriptions__table.is-bordered .el-descriptions__cell) {
    padding: var(--s-descriptions-cell-padding, 12px 14px);
  }

  :deep(.el-descriptions__label) {
    width: v-bind(labelWidth2);
    min-width: 0;
    flex-shrink: 1;
    text-align: v-bind(getTextAlign);
  }

  // 当labelWidth为auto时的样式处理
  :deep(.el-descriptions__label.auto-width) {
    width: auto;
    flex-shrink: 1;
  }

  :deep(.el-descriptions__content) {
    width: calc((100% - v-bind(labelWidth2) * v-bind(descriptionColumn)) / v-bind(descriptionColumn));
    min-width: 100px;
    flex-shrink: 0;
  }

  /* 去掉选择器中的空格 */
  :deep(.el-descriptions__table tr:last-child .el-descriptions__content:last-child) {
    flex: 1 0 100px;
    min-width: 100px;
  }
}
</style>
