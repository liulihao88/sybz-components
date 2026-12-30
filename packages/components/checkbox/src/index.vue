<script setup lang="ts">
import type { SFieldTipProps, SybzComponentTheme } from '../../../types/component-props'
/** @使用方式
<s-checkbox
  v-model="formData.categoryIds"
  :options="tableData.data"
  value="id"
  :showAll="false"
  label="name"
  :customDisabled="judgeDisabled"
></s-checkbox>
*/
import { computed, ref, useAttrs, useSlots } from 'vue'
import { $toast } from '@sybz-components/utils'
import { Check, Minus } from '@element-plus/icons-vue'
import SCompTitle from '@/components/compTitle/src/index.vue'
import SIcon from '@/components/icon/src/index.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import { parseGap, type Gap } from '@/hooks/parseGap'
import CheckboxSlotContent from './CheckboxSlotContent'
import type { CheckboxSlotOption } from './CheckboxSlotContent'
import FieldTip from '../../common/FieldTip.vue'

defineOptions({
  name: 'SCheckbox',
  inheritAttrs: false,
})
const rootAttrs = useAttrs()
const slots = useSlots()
const slotOptions = ref<CheckboxSlotOption[]>([])
const activeOptions = computed(() => (slots.default ? slotOptions.value : mergedProps.value.options))
interface CheckboxOptionContext<Option = Record<string, any>> {
  option: Option
  index: number
  value: unknown
}
interface CheckboxProps extends SFieldTipProps {
  title?: string
  required?: boolean
  compTitleStyle?: Record<string, any>
  type?: string
  /** 选项，支持基础值或对象；对象支持 label、value、disabled、slot、icon、iconAttrs */
  options?: any[]
  variant?: 'checkbox' | 'button'
  /** 显示选项边框；默认 false，开启后优先于 variant，使用普通多选项；单项 border 优先 */
  border?: boolean
  modelValue?: any[]
  label?: string
  value?: string
  min?: number
  max?: number
  showAll?: boolean
  attrs?: Record<string, any>
  customDisabled?: (context: CheckboxOptionContext) => boolean | null
  customLabel?: (context: CheckboxOptionContext) => any
  gap?: Gap
  theme?: SybzComponentTheme
  size?: 'mini' | 'large' | 'default' | 'small'
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  title: undefined,
  required: false,
  compTitleStyle: undefined,
  type: '',
  options: () => [],
  variant: 'checkbox',
  border: false,
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  modelValue: () => [],
  label: 'label',
  value: 'value',
  showAll: undefined,
  attrs: () => ({}),
  // 自定义label显示多个参数的函数
  gap: '',
  theme: 'default',
  size: 'default',
})

const mergedProps = useGlobalComponentConfig('checkbox', props)
const normalizeSize = (size?: string): 'small' | 'default' | 'large' | undefined => {
  if (size === 'mini') return 'small'
  return size === 'small' || size === 'default' || size === 'large' ? size : undefined
}
const normalizedSize = computed(() => normalizeSize(mergedProps.value.size))
const effectiveShowAll = computed(
  () => mergedProps.value.showAll ?? (mergedProps.value.min == null && mergedProps.value.max == null),
)
const { style } = useStyleProps()
const emits = defineEmits<{
  'update:modelValue': [value: any[]]
  change: [value: any[]]
}>()
const effectiveVariant = computed(() => (mergedProps.value.border ? 'checkbox' : mergedProps.value.variant))
const checkType = computed(() => {
  const obj = {
    checkbox: 'el-checkbox',
    button: 'el-checkbox-button',
  }
  return obj[effectiveVariant.value] ?? 'el-checkbox'
})
const getOptionValue = (option: any) =>
  slots.default ? option.value : mergedProps.value.type === 'simple' ? option : option[mergedProps.value.value!]
const isDisabled = computed(
  () => rootAttrs.disabled === '' || Boolean(rootAttrs.disabled ?? mergedProps.value.disabled),
)
const getOptionDisabled = (option: any, index: number) => {
  if (isDisabled.value) return true
  if (option && typeof option === 'object' && option.disabled) return true
  if (typeof mergedProps.value.customDisabled !== 'function') {
    return false
  }
  return mergedProps.value.customDisabled({ option, index, value: getOptionValue(option) }) ?? false
}
const selectedValues = computed<any[]>(() =>
  Array.isArray(mergedProps.value.modelValue) ? mergedProps.value.modelValue : [],
)
const selectableValues = computed(() => [
  ...new Set(activeOptions.value.filter((option, index) => !getOptionDisabled(option, index)).map(getOptionValue)),
])
const selectedCount = computed(
  () => selectableValues.value.filter((value) => selectedValues.value.includes(value)).length,
)
const checkAll = computed(
  () => selectableValues.value.length > 0 && selectedCount.value === selectableValues.value.length,
)
const isIndeterminate = computed(() => selectedCount.value > 0 && !checkAll.value)
function checkAllChange(checked: boolean) {
  if (isDisabled.value || !selectableValues.value.length) return
  const current = selectedValues.value
  emitValue(
    checked
      ? [...new Set([...current, ...selectableValues.value])]
      : current.filter((value) => !selectableValues.value.includes(value)),
  )
}
function invertSelection() {
  if (isDisabled.value || !selectableValues.value.length) return
  const current = selectedValues.value
  const selectedSet = new Set(current)
  const selectableSet = new Set(selectableValues.value)
  // 只反选可选项，禁用项和不在当前选项中的原值保持不变。
  const preserved = current.filter((value) => !selectableSet.has(value))
  const inverted = selectableValues.value.filter((value) => !selectedSet.has(value))
  emitValue([...preserved, ...inverted])
}
const checkAllClass = computed(() => ({
  's-checkbox__all--none': !checkAll.value && !isIndeterminate.value,
  's-checkbox__all--indeterminate': isIndeterminate.value,
  's-checkbox__all--checked': checkAll.value && !isIndeterminate.value,
  [`el-checkbox-button--${normalizedSize.value}`]:
    effectiveVariant.value === 'button' && ['small', 'large'].includes(normalizedSize.value || ''),
}))
function checkLimit(nextLength: number) {
  const currentLength = selectedValues.value.length
  const { min, max } = mergedProps.value
  if (min !== undefined && nextLength < min && nextLength < currentLength) {
    $toast(`最少选 ${min} 个`, 'e')
    return false
  }
  if (max !== undefined && nextLength > max && nextLength > currentLength) {
    $toast(`最多选 ${max} 个`, 'e')
    return false
  }
  return true
}
function emitValue(item: any[]) {
  if (!checkLimit(item.length)) return
  emits('update:modelValue', item)
  emits('change', item)
}
function guardLimitClick(event: MouseEvent | KeyboardEvent) {
  if (event instanceof KeyboardEvent && event.key !== ' ' && event.key !== 'Enter') return
  if (!(event.target instanceof Element) || isDisabled.value) return
  const item = event.target.closest<HTMLElement>(
    '.s-checkbox__wrapper .el-checkbox, .s-checkbox__wrapper .el-checkbox-button',
  )
  const all = event.target.closest('.s-checkbox__invert') ? null : event.target.closest('.s-checkbox__all')
  let nextLength: number
  if (item) {
    const index = slots.default
      ? Array.from(item.closest('.s-checkbox__wrapper')!.querySelectorAll('.el-checkbox, .el-checkbox-button')).indexOf(
          item,
        )
      : Number(item.dataset.optionIndex)
    if (index < 0 || index >= activeOptions.value.length) return
    const option = activeOptions.value[index]
    if (getOptionDisabled(option, index)) return
    const selected = selectedValues.value.includes(getOptionValue(option))
    nextLength = selectedValues.value.length + (selected ? -1 : 1)
  } else if (all && selectableValues.value.length) {
    nextLength = checkAll.value
      ? selectedValues.value.filter((value) => !selectableValues.value.includes(value)).length
      : new Set([...selectedValues.value, ...selectableValues.value]).size
  } else return
  if (!checkLimit(nextLength)) {
    event.preventDefault()
    event.stopPropagation()
  }
}
function handleLabel(option, index) {
  // 如果customLabel是函数就执行customLabel的函数去处理label显示
  if (typeof mergedProps.value.customLabel === 'function') {
    return mergedProps.value.customLabel({ option, index, value: getOptionValue(option) })
  } else {
    let res = mergedProps.value.type === 'simple' ? option : option[mergedProps.value.label]
    return res
  }
}
const filteredAttrs = computed(() => {
  const { label: _label, min: _min, max: _max, class: _class, style: _style, ...rest } = rootAttrs
  return rest
})
const checkboxModel = computed({
  get() {
    return selectedValues.value
  },
  set(value) {
    emitValue(value)
  },
})

const gapValues = computed(() => parseGap(mergedProps.value.gap, 8))
const hasGap = computed(
  () => effectiveVariant.value !== 'button' && mergedProps.value.gap !== '' && mergedProps.value.gap !== undefined,
)
const checkboxClass = computed(() => ({
  's-gap-checkbox': hasGap.value,
  's-checkbox--chenghua': mergedProps.value.theme === 'chenghua',
  's-checkbox--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-checkbox--sybz': mergedProps.value.theme === 'sybz',
  's-checkbox--button': effectiveVariant.value === 'button',
  's-checkbox--mini': mergedProps.value.size === 'mini',
  's-checkbox--show-all': effectiveShowAll.value,
}))
</script>

<template>
  <div
    class="s-checkbox"
    :class="[checkboxClass, rootAttrs.class]"
    :style="[
      rootAttrs.style as any,
      style,
      hasGap ? { '--s-checkbox-gap-x': gapValues.x, '--s-checkbox-gap-y': gapValues.y } : undefined,
    ]"
  >
    <span v-if="mergedProps.title || mergedProps.content" class="s-checkbox__title">
      <SCompTitle
        :title="mergedProps.title"
        type="label"
        :required="mergedProps.required"
        :comp-title-style="mergedProps.compTitleStyle"
      />
      <FieldTip
        v-if="mergedProps.content"
        :content="mergedProps.content"
        :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
        :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
        :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
      />
    </span>
    <div class="s-checkbox__content" @click.capture="guardLimitClick" @keydown.capture="guardLimitClick">
      <component
        :is="checkType"
        v-if="effectiveShowAll"
        :model-value="checkAll"
        class="s-checkbox__all"
        :class="checkAllClass"
        :size="normalizedSize"
        :border="mergedProps.border"
        :indeterminate="isIndeterminate"
        :disabled="isDisabled || !selectableValues.length"
        @change="checkAllChange"
      >
        <span v-if="effectiveVariant === 'button'" class="s-checkbox__all-icon" aria-hidden="true">
          <el-icon v-if="isIndeterminate"><Minus /></el-icon>
          <el-icon v-else-if="checkAll"><Check /></el-icon>
        </span>
        <span class="s-checkbox__all-label">
          <span>全选</span>
          <span class="s-checkbox__divider" aria-hidden="true"></span>
          <button
            type="button"
            class="s-checkbox__invert"
            :disabled="isDisabled || !selectableValues.length"
            @click.stop.prevent="invertSelection"
          >
            反选
          </button>
        </span>
      </component>
      <el-checkbox-group
        v-model="checkboxModel"
        v-bind="{
          disabled: mergedProps.disabled,
          ...filteredAttrs,
          size: normalizedSize,
        }"
        class="s-checkbox__wrapper"
      >
        <CheckboxSlotContent v-if="$slots.default" :border="mergedProps.border" @options="slotOptions = $event">
          <slot />
        </CheckboxSlotContent>
        <template v-else>
          <component
            :is="checkType"
            v-for="(item, index) in mergedProps.options"
            :key="index"
            :size="normalizedSize"
            :border="item?.border ?? mergedProps.border"
            :value="getOptionValue(item)"
            :label="mergedProps.type === 'simple' ? item : item[mergedProps.label!]"
            :disabled="getOptionDisabled(item, index)"
            class="s-checkbox__item"
            :data-option-index="index"
          >
            <slot
              :name="mergedProps.type === 'simple' ? item : item.slot"
              v-bind="mergedProps.type === 'simple' ? {} : item"
            >
              <span v-if="item?.icon" class="s-checkbox-item-content">
                <s-icon :icon="item.icon" size="1em" cursor="inherit" v-bind="item.iconAttrs" />
                <span>{{ handleLabel(item, index) }}</span>
              </span>
              <template v-else>{{ handleLabel(item, index) }}</template>
            </slot>
          </component>
        </template>
      </el-checkbox-group>
    </div>
  </div>
</template>

<style scoped lang="scss">
.s-checkbox {
  display: flex;
  align-items: flex-start;

  .s-checkbox-item-content {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .s-checkbox__title {
    display: inline-flex;
    flex: none;
    align-self: center;
    align-items: center;
    gap: 4px;
    margin-right: 12px;

    :deep(.s-comp-title) {
      margin-right: 0;
    }
  }

  .s-checkbox__content {
    display: contents;
  }

  .s-checkbox__all {
    font-weight: bold;
    margin-bottom: 0;
    white-space: nowrap;
    margin-right: var(--el-checkbox-margin-right, 24px);
  }

  .s-checkbox__all-label {
    display: inline-flex;
    align-items: center;
    gap: 0;

    > span:first-child {
      color: var(--el-color-primary);
    }
  }

  .s-checkbox__divider {
    flex: none;
    width: 1px;
    height: 1em;
    margin: 0 6px;
    background: currentColor;
    color: var(--el-text-color-placeholder);
    border-radius: 1px;
  }

  .s-checkbox__invert {
    display: inline-flex;
    align-items: center;
    flex: none;
    padding: 0;
    margin: 0;
    border: 0;
    background: transparent;
    color: var(--el-text-color-secondary);
    font: inherit;
    font-weight: 400;
    line-height: inherit;
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
      outline-offset: 2px;
      border-radius: 2px;
    }

    &:disabled {
      cursor: not-allowed;
    }
  }
}

.s-checkbox--button {
  --s-checkbox-button-primary: var(--el-color-primary);
  --s-checkbox-button-soft: var(--el-color-primary-light-9);
  --s-checkbox-button-radius: var(--el-border-radius-base);
  align-items: center;
  min-width: 0;

  .s-checkbox__content {
    display: flex;
    align-items: center;
    min-width: 0;
    max-width: 100%;
    padding: 1px;
    border-radius: var(--s-checkbox-button-radius);
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .s-checkbox__content::-webkit-scrollbar {
    display: none;
  }

  .s-checkbox__all {
    display: inline-flex;
    align-items: center;
    font-weight: var(--el-font-weight-primary);
    margin-right: 0;
    vertical-align: top;
  }

  .s-checkbox__wrapper {
    display: flex;
    align-items: flex-start;
    flex: none;
    flex-wrap: nowrap;
  }

  :deep(.el-checkbox-button) {
    flex: none;
  }

  :deep(.s-checkbox__all .el-checkbox-button__inner) {
    display: inline-flex;
    align-items: center;
    border-top-left-radius: var(--s-checkbox-button-radius);
    border-bottom-left-radius: var(--s-checkbox-button-radius);
    background-color: var(--s-checkbox-button-soft);
    border-color: var(--s-checkbox-button-primary);
  }

  :deep(.s-checkbox__all--indeterminate .el-checkbox-button__inner) {
    border-color: var(--s-checkbox-button-primary);
    background: var(--s-checkbox-button-soft);
    color: var(--s-checkbox-button-primary);
    box-shadow: -1px 0 0 0 var(--s-checkbox-button-primary);
  }

  :deep(.s-checkbox__all--checked .el-checkbox-button__inner) {
    border-color: var(--s-checkbox-button-primary);
    background-color: var(--s-checkbox-button-primary);
    color: var(--el-color-white);
  }

  .s-checkbox__all--checked {
    .s-checkbox__all-label > span:first-child {
      color: var(--el-color-white);
    }

    .s-checkbox__divider {
      color: rgba(255, 255, 255, 0.5);
    }

    .s-checkbox__invert {
      color: var(--el-color-white);
    }
  }

  .s-checkbox__all-icon {
    display: inline-flex;
    width: 1em;
    height: 1em;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    margin-right: 6px;
    border: 1px solid var(--s-checkbox-button-primary);
    border-radius: 4px;
    background: var(--el-fill-color-blank);

    .el-icon {
      font-size: calc(1em - 4px);
    }
  }

  .s-checkbox__all--indeterminate .s-checkbox__all-icon {
    border-color: var(--s-checkbox-button-primary);
    background: var(--s-checkbox-button-primary);
    color: var(--el-color-white);
  }

  .s-checkbox__all--checked .s-checkbox__all-icon {
    border-color: var(--el-color-white);
    background: var(--el-color-white);
    color: var(--s-checkbox-button-primary);
  }
}

.s-checkbox--button.s-checkbox--chenghua {
  --s-checkbox-button-primary: var(--s-ch-primary);
  --s-checkbox-button-soft: var(--s-ch-primary-soft);
  --s-checkbox-button-radius: var(--s-ch-radius);
}

.s-checkbox--button.s-checkbox--shijingshan {
  --s-checkbox-button-primary: var(--s-sjs-primary);
  --s-checkbox-button-soft: var(--s-sjs-primary-soft);
  --s-checkbox-button-radius: var(--s-sjs-radius);
}

.s-checkbox--button.s-checkbox--sybz {
  --s-checkbox-button-primary: var(--s-sybz-primary);
  --s-checkbox-button-soft: var(--s-sybz-primary-soft);
  --s-checkbox-button-radius: var(--s-sybz-radius);
}

.s-checkbox--button.s-checkbox--show-all {
  :deep(.s-checkbox__wrapper .el-checkbox-button:first-child .el-checkbox-button__inner) {
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
  }
}

.s-checkbox--mini {
  :deep(.el-checkbox) {
    height: 20px;
    font-size: 12px;
  }

  :deep(.el-checkbox__inner) {
    width: 12px;
    height: 12px;
  }

  :deep(.el-checkbox__label) {
    padding-left: 4px;
    font-size: 12px;
  }

  :deep(.el-checkbox-button__inner) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    height: 20px;
    padding: 2px;
    font-size: 12px;
    line-height: 1;
  }

  :deep(.el-checkbox.is-bordered) {
    height: 20px;
    padding: 0 4px 0 2px;
  }

  .s-checkbox__all-icon {
    margin-right: 4px;
  }
}

.s-gap-checkbox {
  .s-checkbox__all {
    font-weight: bold;
    margin-bottom: 0;
    white-space: nowrap;
    margin-right: var(--s-checkbox-gap-x) !important;
  }

  .s-checkbox__wrapper {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--s-checkbox-gap-x);
    row-gap: var(--s-checkbox-gap-y);

    .s-checkbox__item {
      display: inline-flex;
      align-items: center;
    }
    :deep(.el-checkbox) {
      margin-right: 0;
    }
  }
}
</style>
