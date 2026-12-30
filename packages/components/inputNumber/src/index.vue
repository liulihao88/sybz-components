<template>
  <div
    class="s-input-number"
    v-bind="mergedProps.subAttrs"
    :style="[inputNumberStyle, attrs.style as any, style]"
    :class="inputNumberClass"
  >
    <div v-if="quickTop" class="s-input-number__quick is-top">
      <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
    </div>
    <div class="s-input-number__row">
      <span v-if="quickLeft" class="s-input-number__quick is-left">
        <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
      </span>
      <s-comp-title v-if="mergedProps.title" v-bind="compTitleProps" />
      <div
        class="s-input-number__main"
        :style="inputWidthStyle"
        @mousedown.capture="handleLoopMouseDown"
        @click.capture="handleLoopClick"
        @keydown.capture="handleLoopKeydown"
      >
        <TopTitleOutline
          v-if="mergedProps.topTitle"
          :title="mergedProps.topTitle"
          :square-left="Boolean(mergedProps.title)"
        />
        <el-input-number
          class="s-input-number__inner"
          v-bind="mergedAttrs"
          :model-value="fieldValue"
          @update:model-value="handleModelUpdate"
          @blur="handleBlur"
          @change="handleChange"
        >
          <template v-for="(_, name) in $slots" #[name]="slotProps">
            <slot :name="name" v-bind="slotProps || {}" />
          </template>
        </el-input-number>
      </div>
      <span v-if="quickRight" class="s-input-number__quick is-right">
        <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
      </span>
      <span v-if="mergedProps.content" class="s-input-number__tip">
        <FieldTip
          :content="mergedProps.content"
          :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
          :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
          :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
        />
      </span>
    </div>
    <div v-if="quickBottom" class="s-input-number__quick is-bottom">
      <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
    </div>
    <FieldValidator
      v-if="standalone && normalizedRules.length"
      ref="fieldValidatorRef"
      :model-value="fieldValue"
      :rules="normalizedRules"
    />
    <Transition name="s-field-error">
      <span v-if="showErrorMessage" class="s-field__error" role="alert">{{ errorMessage }}</span>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import useInputWidth from '@/hooks/useInputWidth'
import type {
  SFieldTipProps,
  SFormRule,
  SQuickFillOption,
  SQuickFillProps,
  SQuickFillValue,
  SybzComponentTheme,
} from '../../../types/component-props'
import { computed, ref, useAttrs } from 'vue'
import { usePressRepeat } from '@/hooks/usePressRepeat'
import { processWidth } from '@sybz-components/utils'
import { useFormSize } from 'element-plus'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import useFieldValidate from '@/hooks/useFieldValidate'
import { useStyleProps } from '@/hooks/useStyleProps'
import TopTitleOutline from '../../common/TopTitleOutline.vue'
import FieldValidator from '../../common/FieldValidator.vue'
import FieldTip from '../../common/FieldTip.vue'
import QuickFill from '../../common/QuickFill.vue'

defineOptions({
  name: 'SInputNumber',
  inheritAttrs: false,
})

const attrs = useAttrs()

interface InputNumberProps extends SFieldTipProps, SQuickFillProps {
  modelValue?: number
  title?: string
  /** 嵌在输入框上边框的标题，与左侧前缀 title 区分 */
  topTitle?: string
  compTitleStyle?: Record<string, any>
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  theme?: SybzComponentTheme
  size?: '' | 'large' | 'default' | 'small'
  /** 同时设置 min 和 max 时默认循环；显式设置 loop 可覆盖 */
  loop?: boolean
  subAttrs?: Record<string, any>
  /** 校验规则，写法同 s-form / el-form-item 的 rules；required: true 时显示红色星号 */
  rules?: SFormRule | SFormRule[]
  /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
  errorMode?: 'inline' | 'toast'
}

const props = withDefaults(defineProps<InputNumberProps>(), {
  title: '',
  topTitle: '',
  compTitleStyle: undefined,
  width: '',
  height: '',
  theme: 'default',
  size: '',
  loop: undefined,
  subAttrs: () => ({}),
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  modelValue: undefined,
  quickOptions: () => [],
  quickPosition: 'left',
  quickAttrs: () => ({}),
  rules: () => [],
  errorMode: 'inline',
})
const mergedProps = useGlobalComponentConfig('inputNumber', props)
const { isMobile } = useMobile()
const inputWidthStyle = useInputWidth(() => mergedProps.value.inputWidth)
const { style } = useStyleProps()
const fieldValue = computed(() => mergedProps.value.modelValue)
const { start: startStepRepeat } = usePressRepeat()
const emits = defineEmits<{
  'update:modelValue': [value: number | undefined]
  'quick-select': [value: number | undefined, option: SQuickFillOption, index: number]
}>()
const fieldValidatorRef = ref<InstanceType<typeof FieldValidator>>()
const {
  standalone,
  showErrorMessage,
  errorMessage,
  fieldClass,
  normalizedRules,
  validate,
  clearValidate,
  handleBlur,
  handleChange,
} = useFieldValidate({
  rules: () => mergedProps.value.rules,
  errorMode: () => mergedProps.value.errorMode,
  label: () => mergedProps.value.title,
  messagePrefix: '请输入',
  runValidate: (trigger) => fieldValidatorRef.value?.validate(trigger) ?? Promise.resolve({ valid: true, message: '' }),
})
const effectiveSize = useFormSize(computed(() => mergedProps.value.size || undefined))
const isDisabled = computed(() => (attrs.disabled ?? mergedProps.value.disabled) === true || attrs.disabled === '')

const readBound = (key: 'min' | 'max') => {
  const raw = attrs[key]
  if (raw === undefined || raw === null || raw === '') return undefined
  const value = Number(raw)
  return Number.isFinite(value) ? value : undefined
}
const canLoop = computed(() => {
  const min = readBound('min')
  const max = readBound('max')
  return (mergedProps.value.loop ?? true) && min !== undefined && max !== undefined && min < max
})

const quickOptions = computed<SQuickFillOption[]>(() => {
  const min = readBound('min')
  const max = readBound('max')

  return (mergedProps.value.quickOptions ?? [])
    .map((item: SQuickFillValue): SQuickFillOption | null => {
      const config = typeof item === 'object' && item !== null ? item : undefined
      const rawValue = config ? config.value : item
      const value = Number(rawValue)

      if (!Number.isFinite(value)) return null

      const outOfRange = (min !== undefined && value < min) || (max !== undefined && value > max)

      return {
        label: config?.label ?? String(rawValue),
        value,
        disabled: Boolean(config?.disabled || outOfRange),
        icon: config?.icon,
        iconAttrs: config?.iconAttrs,
      }
    })
    .filter((option): option is SQuickFillOption => option !== null)
})

const quickPosition = computed(() => {
  const position = mergedProps.value.quickPosition as string | undefined
  // 兼容旧值 before / after，对外统一使用 left / right
  if (position === 'before') return 'left'
  if (position === 'after') return 'right'
  return position ?? 'left'
})
const quickLeft = computed(() => quickOptions.value.length > 0 && quickPosition.value === 'left')
const quickRight = computed(() => quickOptions.value.length > 0 && quickPosition.value === 'right')
const quickTop = computed(() => quickOptions.value.length > 0 && quickPosition.value === 'top')
const quickBottom = computed(() => quickOptions.value.length > 0 && quickPosition.value === 'bottom')

const quickFillProps = computed(() => ({
  modelValue: fieldValue.value,
  options: quickOptions.value,
  size: (mergedProps.value.size as 'small' | 'default' | 'large') || undefined,
  disabled: isDisabled.value,
  quickAttrs: mergedProps.value.quickAttrs,
}))

const callChangeListener = (value: number | undefined, oldValue: number | undefined) => {
  const listener = attrs.onChange

  if (typeof listener === 'function') {
    listener(value, oldValue)
  } else if (Array.isArray(listener)) {
    listener.forEach((handler) => typeof handler === 'function' && handler(value, oldValue))
  }
}

const handleModelUpdate = (value: number | undefined) => {
  emits('update:modelValue', value)
}

const loopTo = (direction: 'increase' | 'decrease', event?: Event) => {
  if (
    !canLoop.value ||
    isDisabled.value ||
    attrs.readonly === true ||
    attrs.readonly === '' ||
    attrs.controls === false
  )
    return false
  const min = readBound('min')
  const max = readBound('max')
  const value = fieldValue.value
  if (min === undefined || max === undefined || value === undefined) return false
  const next =
    direction === 'decrease' && value <= min ? max : direction === 'increase' && value >= max ? min : undefined
  if (next === undefined) return false
  event?.preventDefault()
  event?.stopPropagation()
  emits('update:modelValue', next)
  handleChange()
  callChangeListener(next, value)
  return true
}

const handleLoopButton = (event: MouseEvent) => {
  const target = event.target
  if (!(target instanceof Element)) return
  if (target.closest('.el-input-number__decrease')) loopTo('decrease', event)
  else if (target.closest('.el-input-number__increase')) loopTo('increase', event)
}

const triggerStep = (button: HTMLElement, direction: 'increase' | 'decrease') => {
  if (loopTo(direction)) return
  button.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'Enter',
      code: 'Enter',
      bubbles: false,
      cancelable: true,
    }),
  )
}

// 接管 Element Plus 原生重复点击，保留其步进/精度逻辑，同时把长按速度提高一倍。
const handleLoopMouseDown = (event: MouseEvent) => {
  if (event.button !== 0 || !(event.target instanceof Element)) return
  const button = event.target.closest<HTMLElement>('.el-input-number__decrease, .el-input-number__increase')
  if (!button) return
  event.preventDefault()
  event.stopPropagation()
  if (isDisabled.value || attrs.readonly === true || attrs.readonly === '' || attrs.controls === false) return
  if (button.classList.contains('is-disabled') && !canLoop.value) return

  const direction = button.classList.contains('el-input-number__decrease') ? 'decrease' : 'increase'
  startStepRepeat(
    () => {
      if (isDisabled.value || attrs.readonly === true || attrs.readonly === '' || attrs.controls === false) return
      triggerStep(button, direction)
    },
    { immediate: true },
  )
}
const handleLoopClick = (event: MouseEvent) => {
  // detail 为 0 的辅助技术 / 程序触发点击没有前置 mousedown。
  if (event.detail === 0) handleLoopButton(event)
}

const handleLoopKeydown = (event: KeyboardEvent) => {
  if (event.key === 'ArrowDown') loopTo('decrease', event)
  else if (event.key === 'ArrowUp') loopTo('increase', event)
  else if (event.key === 'Enter' && event.target instanceof Element) {
    if (event.target.closest('.el-input-number__decrease')) loopTo('decrease', event)
    else if (event.target.closest('.el-input-number__increase')) loopTo('increase', event)
  }
}

const handleQuickUpdate = (value: number | undefined) => {
  emits('update:modelValue', value)
}

const handleQuickSelect = (value: number | undefined, option: SQuickFillOption | undefined, index: number) => {
  const oldValue = fieldValue.value
  const selectedOption = option ?? { label: String(value), value }

  emits('quick-select', value, selectedOption, index)
  handleChange()
  callChangeListener(value, oldValue)
}

const compTitleProps = computed(() => {
  const titleProps: Record<string, any> = {
    title: mergedProps.value.title,
    size: effectiveSize.value || undefined,
    theme: mergedProps.value.theme,
  }

  if (mergedProps.value.compTitleStyle !== undefined) {
    titleProps.compTitleStyle = mergedProps.value.compTitleStyle
  }

  return titleProps
})

const inputNumberClass = computed(() => [
  attrs.class,
  {
    'has-quick-top': quickTop.value,
    'has-quick-bottom': quickBottom.value,
    's-input-number--chenghua': mergedProps.value.theme === 'chenghua',
    's-input-number--shijingshan': mergedProps.value.theme === 'shijingshan',
    's-input-number--sybz': mergedProps.value.theme === 'sybz',
    's-input-number--top-title': Boolean(mergedProps.value.topTitle),
    'has-title': !!mergedProps.value.title,
    'is-disabled': isDisabled.value,
    'is-loop': canLoop.value,
    's-is-mobile': isMobile.value,
    ...fieldClass.value,
  },
])

const mergedAttrs = computed(() => {
  const baseAttrs = {
    'controls-position': 'right',
    size: mergedProps.value.size || undefined,
    disabled: mergedProps.value.disabled,
  }

  const merged = Object.entries(attrs).reduce((obj, [key, value]) => {
    if (key !== 'class' && key !== 'style') {
      obj[key] = value
    }
    return obj
  }, baseAttrs)

  if (mergedProps.value.topTitle && !merged['aria-label']) {
    merged['aria-label'] = mergedProps.value.topTitle
  }

  return merged
})

const inputNumberStyle = computed(() => {
  const style: Record<string, any> = {
    '--s-input-number-height': `var(--el-component-size${effectiveSize.value && effectiveSize.value !== 'default' ? `-${effectiveSize.value}` : ''}, 32px)`,
  }

  if (mergedProps.value.width) {
    style.width = processWidth(mergedProps.value.width, true)
  }

  if (mergedProps.value.height) {
    const inputNumberHeight = processWidth(mergedProps.value.height, true)
    style['--s-input-number-control-height'] = inputNumberHeight
    if (!quickTop.value && !quickBottom.value) {
      style.height = inputNumberHeight
    }
    style['--s-input-number-height'] = inputNumberHeight
    style['--el-input-height'] = inputNumberHeight
  }

  return style
})

defineExpose({
  validate,
  clearValidate,
})
</script>

<style scoped lang="scss">
@use '../../../styles/mixins/field' as field;

.s-input-number {
  display: inline-flex;
  flex-direction: column;
  align-items: stretch;
  vertical-align: middle;

  // 移动端默认占满一行，显式传入的 width / w 仍以内联样式为准。
  &.s-is-mobile {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .s-input-number__row {
    display: flex;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    height: var(--s-input-number-control-height, 100%);
  }

  @include field.s-field-required;

  &.is-error:not(.s-input-number--top-title) {
    :deep(.el-input__wrapper),
    :deep(.el-input__wrapper:hover),
    :deep(.el-input__wrapper.is-focus) {
      box-shadow: 0 0 0 1px var(--el-color-danger) inset;
    }
  }

  .s-input-number__main {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  .s-input-number__quick {
    display: inline-flex;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 60%;
  }

  .s-input-number__quick.is-left {
    margin-right: 8px;
  }

  .s-input-number__quick.is-right {
    margin-left: 8px;
  }

  .s-input-number__quick.is-top,
  .s-input-number__quick.is-bottom {
    display: flex;
    width: 100%;
    max-width: 100%;
  }

  .s-input-number__quick.is-top {
    margin-bottom: 8px;
  }

  .s-input-number__quick.is-bottom {
    margin-top: 8px;
  }

  &.has-quick-top,
  &.has-quick-bottom {
    &.is-required {
      padding-left: 0;

      &::before {
        display: none;
      }
    }

    &.is-required .s-input-number__row {
      position: relative;
      box-sizing: border-box;
      padding-left: 10px;

      &::before {
        @include field.s-field-star;
      }
    }
  }

  .s-input-number__tip {
    display: inline-flex;
    flex: none;
    margin-left: 8px;
  }

  .s-input-number__inner {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  &.is-loop:not(.is-disabled) :deep(.el-input-number__decrease.is-disabled),
  &.is-loop:not(.is-disabled) :deep(.el-input-number__increase.is-disabled) {
    color: var(--el-text-color-regular);
    cursor: pointer;
  }

  :deep(.el-input-number .el-input),
  :deep(.el-input-number .el-input__wrapper) {
    height: 100%;
    min-height: var(--s-input-number-height, var(--el-input-height, 32px));
  }

  :deep(.el-input-number.is-controls-right .el-input-number__decrease),
  :deep(.el-input-number.is-controls-right .el-input-number__increase) {
    // 按实际容器高度平分，兼容表单拉伸及百分比高度。
    height: calc(50% - 1px);
    line-height: normal;
  }

  &.has-title :deep(.el-input-number .el-input__wrapper),
  &.has-title :deep(.el-input-number .el-input-number__decrease) {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }

  &.s-input-number--top-title {
    &:hover {
      --s-top-title-border-color: var(--el-border-color-hover);
    }

    &:focus-within {
      --s-top-title-border-color: var(--el-color-primary);
    }

    &.is-disabled,
    &.is-disabled:hover {
      --s-top-title-border-color: var(--el-disabled-border-color);
    }

    // 边框由 TopTitleOutline 绘制，内层输入框不再重复描边，避免 1px 线穿过标题。
    .s-input-number__main :deep(.el-input-number .el-input__wrapper),
    .s-input-number__main :deep(.el-input-number .el-input__wrapper:hover),
    .s-input-number__main :deep(.el-input-number .el-input__wrapper.is-focus),
    .s-input-number__main :deep(.el-input-number .el-input-number__decrease:hover ~ .el-input .el-input__wrapper),
    .s-input-number__main :deep(.el-input-number .el-input-number__increase:hover ~ .el-input .el-input__wrapper) {
      box-shadow: none;
    }
  }

  // 放在 top-title hover 规则之后，错误态才能覆盖悬停色。
  &.is-error.s-input-number--top-title {
    --s-top-title-border-color: var(--el-color-danger);
  }
}

// 在 s-form 中由 el-form-item 标记错误态，默认主题也保持上边框标题一致。
:global(.el-form-item.is-error .s-input-number.s-input-number--top-title) {
  --s-top-title-border-color: var(--el-color-danger);

  .s-input-number__main .el-input__wrapper,
  .s-input-number__main .el-input__wrapper:hover,
  .s-input-number__main .el-input__wrapper.is-focus,
  .s-input-number__main .el-input-number__decrease:hover ~ .el-input:not(.is-disabled) .el-input__wrapper,
  .s-input-number__main .el-input-number__increase:hover ~ .el-input:not(.is-disabled) .el-input__wrapper {
    box-shadow: none;
  }
}
</style>
