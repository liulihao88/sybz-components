<template>
  <div class="s-radio-box" :class="radioClass" :style="style">
    <span v-if="mergedProps.title || mergedProps.content" class="s-radio-box__title">
      <SCompTitle
        v-if="mergedProps.title"
        :title="mergedProps.title"
        type="label"
        :required="mergedProps.required"
        :comp-title-style="mergedProps.compTitleStyle"
      >
        <RichTextContent
          v-if="mergedProps.dangerouslyUseHTMLString"
          :html="mergedProps.title"
          :theme="mergedProps.theme"
        />
        <template v-else>{{ mergedProps.title }}</template>
      </SCompTitle>
      <FieldTip
        v-if="mergedProps.content"
        :content="mergedProps.content"
        :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
        :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
        :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
      />
    </span>
    <el-radio-group
      v-bind="groupAttrs"
      :class="{ 's-radio-group--custom-gap': hasCustomGap }"
      :style="groupStyle"
      @click.capture="clearSelection"
      @keydown.capture="clearSelection"
      @update:model-value="emit('update:modelValue', $event)"
      @change="emit('change', $event)"
    >
      <slot>
        <component
          :is="radioType"
          v-for="(item, index) in parseOptions"
          :key="getOptionKey(item, index)"
          v-bind="getOptionAttrs(item)"
          :size="normalizeSize(item.size ?? mergedProps.itemAttrs?.size ?? mergedProps.size)"
          :label="item[mergedProps.label!]"
          :value="item[mergedProps.value!]"
          :border="item.border ?? mergedProps.itemAttrs?.border ?? mergedProps.border"
          :disabled="getOptionDisabled(item, index)"
          :class="[
            mergedProps.itemAttrs?.class,
            item.class,
            {
              's-radio-button--empty': isEmptyButtonLabel(item, index),
              's-radio-item--mini': (item.size ?? mergedProps.itemAttrs?.size ?? mergedProps.size) === 'mini',
              's-radio-item--width': (item.style?.width ?? mergedProps.itemAttrs?.style?.width) !== undefined,
              's-radio-item--padding': (item.style?.padding ?? mergedProps.itemAttrs?.style?.padding) !== undefined,
            },
          ]"
          :style="getOptionStyle(item)"
        >
          <slot :name="'slot' in item ? item.slot : undefined" v-bind="item">
            <span v-if="item.icon" class="s-radio-item-content">
              <s-icon :icon="item.icon" size="1em" cursor="inherit" v-bind="item.iconAttrs" />
              <span>{{ getOptionLabel(item, index) }}</span>
            </span>
            <template v-else>{{ getOptionLabel(item, index) }}</template>
          </slot>
        </component>
      </slot>
    </el-radio-group>
  </div>
</template>

<script setup lang="ts">
import type { SFieldTipProps, SybzComponentTheme } from '../../../types/component-props'
import { computed, nextTick, useAttrs } from 'vue'
import type { CSSProperties } from 'vue'
import { processWidth } from '@sybz-components/utils'
import SCompTitle from '@/components/compTitle/src/index.vue'
import SIcon from '@/components/icon/src/index.vue'
import { parseGap, type GapValue } from '@/hooks/parseGap'
import type { RadioItem, RadioOption, RadioOptionValue } from './radio'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import FieldTip from '../../common/FieldTip.vue'
import RichTextContent from '../../utils/RichTextContent.vue'

defineOptions({
  name: 'SRadio',
  inheritAttrs: false,
})
interface RadioProps extends SFieldTipProps {
  /** 左侧标题，默认解析白名单 HTML 和组件标签；dangerouslyUseHTMLString=false 时显示纯文本 */
  title?: string
  required?: boolean
  compTitleStyle?: Record<string, any>
  theme?: SybzComponentTheme
  size?: 'mini' | 'small' | 'default' | 'large'
  type?: 'boolean' | 'simple' | ''
  variant?: 'radio' | 'button'
  /** 统一透传给每个选项的属性；单项配置优先，style.width / padding 同时作用于按钮内容 */
  itemAttrs?: Record<string, any>
  options?: RadioOption[]
  /** 再次点击已选项取消选中，清空值为 undefined；默认 false */
  clearable?: boolean
  /** 清空时写入的值或返回该值的函数；默认 undefined */
  valueOnClear?: string | number | boolean | null | (() => string | number | boolean | null | undefined)
  /** 显示选项边框；默认 false，开启后优先于 variant，使用普通单选项 */
  border?: boolean
  gap?: string | number | [GapValue, GapValue]
  value?: any
  label?: any
  customLabel?: (context: RadioOptionContext) => any
  customDisabled?: (context: RadioOptionContext) => boolean | null
}

interface RadioOptionContext {
  option: RadioItem
  index: number
  value: unknown
}

const radioTypeColors = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'info',
} as const

const props = withDefaults(defineProps<RadioProps>(), {
  title: undefined,
  required: false,
  compTitleStyle: undefined,
  theme: 'default',
  size: 'default',
  type: '',
  variant: 'radio',
  itemAttrs: () => ({}),
  options: () => [],
  border: false,
  clearable: false,
  valueOnClear: undefined,
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  value: 'value',
  label: 'label',
})
const emit = defineEmits<{
  'update:modelValue': [value: string | number | boolean | null | undefined]
  change: [value: string | number | boolean | null | undefined]
}>()
const clearSelection = (event: MouseEvent | KeyboardEvent) => {
  if (!mergedProps.value.clearable) return
  if (event instanceof KeyboardEvent && event.key !== ' ') return
  if (!(event.target instanceof Element)) return
  const option = event.target.closest('.el-radio, .el-radio-button')
  const input = option?.querySelector<HTMLInputElement>('input[type="radio"]')
  // 点击原生 radio 时，浏览器会在 click 捕获阶段前先把 checked 改为 true。
  // 依据组件渲染的选中态判断，避免把本次正常选择误判成取消。
  if (!input || input.disabled || !option?.matches('.is-checked, .is-active')) return
  event.preventDefault()
  event.stopPropagation()
  const value = mergedProps.value.valueOnClear
  const clearedValue = typeof value === 'function' ? value() : value
  emit('update:modelValue', clearedValue)
  emit('change', clearedValue)
  // preventDefault 后浏览器可能恢复原生 checked；在受控值清空后同步它。
  void nextTick(() => {
    input.checked = Boolean(option?.matches('.is-checked, .is-active'))
  })
}
const mergedProps = useGlobalComponentConfig('radio', props)
const attrs = useAttrs()
const { style } = useStyleProps()
const normalizeSize = (size?: string): 'small' | 'default' | 'large' | undefined => {
  if (size === 'mini') return 'small'
  return size === 'small' || size === 'default' || size === 'large' ? size : undefined
}
const groupAttrs = computed(() => ({
  disabled: mergedProps.value.disabled,
  ...attrs,
  size: normalizeSize(mergedProps.value.size),
}))
const defaultRadioGap = 16
const gapValue = computed(() => {
  if (effectiveVariant.value === 'button') return undefined
  const gap = mergedProps.value.gap
  if (gap !== undefined && gap !== '') return gap
  return defaultRadioGap
})
const hasCustomGap = computed(() => gapValue.value !== undefined && gapValue.value !== '')
const groupStyle = computed<CSSProperties | undefined>(() => {
  if (!hasCustomGap.value) return undefined
  const { x, y } = Array.isArray(gapValue.value)
    ? parseGap(gapValue.value)
    : { x: processWidth(gapValue.value, true), y: processWidth(gapValue.value, true) }
  return { rowGap: y, '--s-radio-gap-x': x } as CSSProperties
})
const effectiveVariant = computed(() => (mergedProps.value.border ? 'radio' : mergedProps.value.variant))
const radioType = computed(() => {
  const obj = {
    radio: 'el-radio',
    button: 'el-radio-button',
  }
  return obj[effectiveVariant.value] ?? 'el-radio'
})
const isBaseOption = (option: RadioOption): option is RadioOptionValue => {
  return ['string', 'number', 'boolean'].includes(typeof option)
}
const normalizeOption = (option: RadioOption): RadioItem => {
  if (isBaseOption(option)) {
    return {
      label: option,
      value: option,
    }
  }

  return option
}
const parseOptions = computed(() => {
  if (mergedProps.value.type === 'boolean') {
    return [
      { label: true, value: true },
      { label: false, value: false },
    ]
  }
  return mergedProps.value.options.map(normalizeOption)
})
const getOptionKey = (option: RadioItem, index: number) => {
  const value = option[mergedProps.value.value as keyof RadioItem]
  return typeof value === 'string' || typeof value === 'number' ? value : index
}
const getOptionAttrs = (option: RadioItem) => {
  const {
    class: _class,
    color: _color,
    disabled: _disabled,
    icon: _icon,
    iconAttrs: _iconAttrs,
    label: _label,
    slot: _slot,
    style: _style,
    type: _type,
    value: _value,
    ...attrs
  } = option
  const { class: _globalClass, style: _globalStyle, ...itemAttrs } = mergedProps.value.itemAttrs ?? {}
  return { ...itemAttrs, ...attrs }
}
const isDisabled = computed(() => attrs.disabled === '' || Boolean(attrs.disabled ?? mergedProps.value.disabled))
const getOptionDisabled = (option: RadioItem, index: number) => {
  if (isDisabled.value || (option.disabled ?? mergedProps.value.itemAttrs?.disabled)) return true
  if (typeof mergedProps.value.customDisabled !== 'function') return false
  return (
    mergedProps.value.customDisabled({ option, index, value: option[mergedProps.value.value as keyof RadioItem] }) ??
    false
  )
}
const getOptionLabel = (option: RadioItem, index: number) => {
  if (typeof mergedProps.value.customLabel !== 'function') return option[mergedProps.value.label as keyof RadioItem]
  return mergedProps.value.customLabel({
    option,
    index,
    value: option[mergedProps.value.value as keyof RadioItem],
  })
}
const isEmptyButtonLabel = (option: RadioItem, index: number) => {
  if (effectiveVariant.value !== 'button') return false
  if ('slot' in option && option.slot) return false
  if (option.icon) return false

  const label = getOptionLabel(option, index)
  return label === null || label === undefined || String(label).trim() === ''
}
const getTypeColors = (type: keyof typeof radioTypeColors) => {
  if (mergedProps.value.theme === 'chenghua') {
    return {
      color: `var(--s-ch-${type})`,
      hoverBg: `rgba(var(--s-ch-${type}-rgb), 0.08)`,
      hoverBorder: `rgba(var(--s-ch-${type}-rgb), 0.42)`,
    }
  }

  if (mergedProps.value.theme === 'shijingshan') {
    return {
      color: `var(--s-sjs-${type})`,
      hoverBg: `rgba(var(--s-sjs-${type}-rgb), 0.08)`,
      hoverBorder: `rgba(var(--s-sjs-${type}-rgb), 0.42)`,
    }
  }
  if (mergedProps.value.theme === 'sybz') {
    return {
      color: `var(--s-sybz-${type})`,
      hoverBg: `rgba(var(--s-sybz-${type}-rgb), 0.08)`,
      hoverBorder: `rgba(var(--s-sybz-${type}-rgb), 0.42)`,
    }
  }

  return {
    color: `var(--el-color-${type})`,
    hoverBg: `var(--el-color-${type}-light-9)`,
    hoverBorder: `var(--el-color-${type}-light-5)`,
  }
}
const getOptionStyle = (option: RadioItem): CSSProperties | undefined => {
  const itemStyle = { ...mergedProps.value.itemAttrs?.style, ...option.style } as CSSProperties
  if (effectiveVariant.value !== 'button') return itemStyle
  const { padding, ...buttonStyle } = itemStyle

  const itemType = option.type ?? mergedProps.value.itemAttrs?.type
  const type = itemType && radioTypeColors[itemType as keyof typeof radioTypeColors]

  const typeColors = getTypeColors(type || 'primary')

  return {
    '--s-radio-button-color': option.color || mergedProps.value.itemAttrs?.color || typeColors?.color,
    ...(typeColors
      ? {
          '--s-radio-button-hover-bg': typeColors.hoverBg,
          '--s-radio-button-hover-border': typeColors.hoverBorder,
          '--s-radio-button-hover-text': typeColors.color,
        }
      : {}),
    ...buttonStyle,
    '--s-radio-item-padding': typeof padding === 'number' ? `${padding}px` : padding,
  } as CSSProperties
}
const radioClass = computed(() => {
  return {
    's-radio-box--chenghua': mergedProps.value.theme === 'chenghua',
    's-radio-box--shijingshan': mergedProps.value.theme === 'shijingshan',
    's-radio-box--sybz': mergedProps.value.theme === 'sybz',
    's-radio-box--button': effectiveVariant.value === 'button',
    's-radio-box--mini': mergedProps.value.size === 'mini',
    's-radio-box--border': Boolean(attrs.border ?? mergedProps.value.border),
  }
})
</script>

<style lang="scss" scoped>
.s-radio-box {
  display: flex;

  .s-radio-item-content {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  :deep(.s-radio-item--width .el-radio-button__inner) {
    width: 100%;
    box-sizing: border-box;
  }

  :deep(.s-radio-item--padding .el-radio-button__inner) {
    padding: var(--s-radio-item-padding);
  }

  .s-radio-box__title {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 4px;
    margin-right: 12px;

    :deep(.s-comp-title) {
      margin-right: 0;
    }
  }
}

.s-radio-box--button {
  align-items: center;
  min-width: 0;

  :deep(.el-radio-group) {
    min-width: 0;
    max-width: 100%;
    padding: 1px;
    border-radius: var(--s-radio-scroll-radius, var(--el-border-radius-base));
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  :deep(.el-radio-group::-webkit-scrollbar) {
    display: none;
  }

  :deep(.el-radio-button) {
    flex: none;
  }

  :deep(.el-radio-button:only-child .el-radio-button__inner) {
    border-radius: var(--s-radio-scroll-radius, var(--el-border-radius-base));
    outline: none;
  }

  :deep(.el-radio-button:only-child .el-radio-button__original-radio:focus-visible + .el-radio-button__inner) {
    outline: 2px solid var(--s-radio-button-color, var(--el-color-primary));
    outline-offset: -2px;
  }

  // 空字符串选项没有文本行盒，补一个零宽字符让按钮高度与其它按钮一致
  :deep(.el-radio-button.s-radio-button--empty .el-radio-button__inner)::after {
    content: '\200b';
  }

  :deep(.el-radio-button:not(.is-disabled, .is-active) .el-radio-button__inner:hover) {
    border-color: var(--s-radio-button-hover-border, var(--el-color-primary-light-5));
    outline-color: var(--s-radio-button-hover-border, var(--el-color-primary-light-5));
    background-color: var(--s-radio-button-hover-bg, var(--el-color-primary-light-9));
    color: var(--s-radio-button-hover-text, var(--el-color-primary));
  }

  :deep(.el-radio-button.is-active .el-radio-button__inner) {
    border-color: var(--s-radio-button-color, var(--el-color-primary));
    outline-color: var(--s-radio-button-color, var(--el-color-primary));
    background-color: var(--s-radio-button-color, var(--el-color-primary));
    box-shadow: -1px 0 0 0 var(--s-radio-button-color, var(--el-color-primary));
  }
}

.s-radio-box--button.s-radio-box--chenghua {
  --s-radio-scroll-radius: var(--s-ch-radius);
}

.s-radio-box--button.s-radio-box--shijingshan {
  --s-radio-scroll-radius: var(--s-sjs-radius);
}

.s-radio-box--button.s-radio-box--sybz {
  --s-radio-scroll-radius: var(--s-sybz-radius);
}

.s-radio-box--button:is(.s-radio-box--sybz, .s-radio-box--shijingshan) {
  :deep(.el-radio-button.is-active.is-disabled .el-radio-button__inner) {
    color: var(--el-color-white);
  }
}

.s-radio-box--mini,
.s-radio-item--mini {
  :deep(.el-radio) {
    height: 20px;
    font-size: 12px;
  }

  :deep(.el-radio__inner) {
    width: 12px;
    height: 12px;
  }

  :deep(.el-radio__label) {
    padding-left: 4px;
    font-size: 12px;
  }

  :deep(.el-radio-button__inner) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    height: 20px;
    padding: 2px;
    font-size: 12px;
    line-height: 1;
  }

  :deep(.el-radio.is-bordered) {
    height: 20px;
    padding: 0 4px 0 2px;
  }
}

:deep(.s-radio-group--custom-gap) {
  flex-wrap: wrap;

  > .el-radio:not(:last-child) {
    margin-right: var(--s-radio-gap-x);
  }
}
</style>
