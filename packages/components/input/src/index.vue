<template>
  <div
    class="s-input"
    v-bind="mergedProps.subAttrs"
    :style="[mergedStyle, rootStyle]"
    :class="[
      inputClass,
      fieldClass,
      { 'is-required': mergedProps.required, 'has-quick-top': quickTop, 'has-quick-bottom': quickBottom },
    ]"
  >
    <div v-if="quickTop" class="s-input__quick is-top">
      <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
    </div>
    <div class="s-input__row">
      <QuickFill
        v-if="quickLeft"
        v-bind="quickFillProps"
        @update:model-value="handleQuickUpdate"
        @select="handleQuickSelect"
      />
      <el-tooltip
        :content="inputTooltipContent"
        :disabled="inputTooltipDisabled"
        :visible="inputTooltipVisible"
        :persistent="false"
        transition="s-input-tooltip-no-transition"
        v-bind="mergedProps.tooltipAttrs"
      >
        <div ref="inputMainRef" class="s-input__main" :style="inputWidthStyle" @mouseleave="hideInputTooltip">
          <TopTitleOutline
            v-if="mergedProps.topTitle"
            :title="mergedProps.topTitle"
            :square-left="Boolean(attrs.title || slots.prepend)"
            :square-right="Boolean(slots.append)"
          />
          <el-autocomplete
            v-if="mergedProps.options"
            :model-value="data"
            :fetch-suggestions="querySearch"
            :placeholder="handlePlaceholder()"
            :clearable="$attrs.clearable !== false"
            v-bind="mergedAttrs"
            @clear="handleClear"
            @keyup.enter="triggerSearch"
            @mouseover="inputOnMouseOver($event)"
            @blur="handleBlur"
            @update:model-value="handleInputUpdate"
          >
            <template v-if="$attrs.title || $slots.prepend" #prepend>
              <slot v-if="$slots.prepend" name="prepend" />
              <div v-else :style="{ ...computedBoxStyle }" class="s-input__title">
                {{ $attrs.title }}
              </div>
            </template>
            <template v-if="$slots.suffix || showSearchButton" #suffix>
              <slot name="suffix" />
              <button
                v-if="showSearchButton"
                type="button"
                class="s-input__search-button"
                :disabled="isDisabled"
                aria-label="搜索"
                title="搜索"
                @click.stop="triggerSearch"
              >
                <s-icon icon="Search" />
              </button>
            </template>
          </el-autocomplete>

          <el-input
            v-else
            :model-value="data"
            :placeholder="handlePlaceholder()"
            class="kd-ipt"
            :show-password="showPassword"
            :class="{ 'kd-textarea': $attrs.type === 'textarea' }"
            v-bind="mergedAttrs"
            :show-word-limit="handleShowWordLimit()"
            @clear="handleClear"
            @focus="focusHandler($event)"
            @keyup.enter="triggerSearch"
            @mouseover="inputOnMouseOver($event)"
            @blur="handleBlur"
            @update:model-value="handleInputUpdate"
          >
            <template v-if="$attrs.title || $slots.prepend" #prepend>
              <slot v-if="$slots.prepend" name="prepend" />
              <div v-else :style="{ ...computedBoxStyle }" class="s-input__title">
                {{ $attrs.title }}
              </div>
            </template>
            <!-- 插槽默认内容 -->
            <slot />

            <!-- 前缀插槽 -->
            <template v-if="$slots.prefix" #prefix>
              <slot name="prefix" />
            </template>

            <!-- 后缀插槽 -->
            <template v-if="$slots.suffix || showSearchButton" #suffix>
              <slot name="suffix" />
              <button
                v-if="showSearchButton"
                type="button"
                class="s-input__search-button"
                :disabled="isDisabled"
                aria-label="搜索"
                title="搜索"
                @click.stop="triggerSearch"
              >
                <s-icon icon="Search" />
              </button>
            </template>

            <!-- 后置插槽 -->
            <template v-if="$slots.append" #append>
              <slot name="append" />
            </template>
          </el-input>
          <s-icon v-if="showTextareaClear" icon="circle-close" class="s-input__clear" @click="clearTextareaValue" />
        </div>
      </el-tooltip>
      <QuickFill
        v-if="quickRight"
        v-bind="quickFillProps"
        @update:model-value="handleQuickUpdate"
        @select="handleQuickSelect"
      />
      <FieldTip
        v-if="mergedProps.content"
        :content="mergedProps.content"
        :dangerouslyUseHTMLString="htmlStringEnabled"
        :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
        :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
      />
    </div>
    <div v-if="quickBottom" class="s-input__quick is-bottom">
      <QuickFill v-bind="quickFillProps" @update:model-value="handleQuickUpdate" @select="handleQuickSelect" />
    </div>

    <FieldValidator
      v-if="standalone && normalizedRules.length"
      ref="fieldValidatorRef"
      :model-value="data"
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
import { ref, computed, useAttrs, useSlots, watch, nextTick, getCurrentInstance, onBeforeUnmount } from 'vue'
import { useVModel } from '@vueuse/core'
import { processWidth, getType, $toast } from '@sybz-components/utils'
import { inputProps } from 'element-plus/es/components/input/src/input'
import type { InputPropsPublic } from 'element-plus/es/components/input/src/input'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import useFieldValidate from '@/hooks/useFieldValidate'
import { useStyleProps } from '@/hooks/useStyleProps'
import TopTitleOutline from '../../common/TopTitleOutline.vue'
import FieldValidator from '../../common/FieldValidator.vue'
import FieldTip from '../../common/FieldTip.vue'
import QuickFill from '../../common/QuickFill.vue'
const attrs = useAttrs()
const slots = useSlots()
const instance = getCurrentInstance()

defineOptions({
  name: 'SInput',
  inheritAttrs: false,
})

type InputSize = NonNullable<InputPropsPublic['size']>

const normalizeInputSize = (size: unknown): InputSize | undefined => {
  if (!inputProps.size.validator?.(size)) {
    return undefined
  }

  return size ? (size as InputSize) : undefined
}

interface SInputProps extends SFieldTipProps, SQuickFillProps {
  modelValue: any
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  compTitleStyle?: Record<string, any>
  /** 嵌在输入框上边框的标题，与左侧前缀 title 区分 */
  topTitle?: string
  maxlength?: string | number
  hideMaxLengthError?: boolean
  maxLengthErrorText?: string
  size?: InputSize | ''
  theme?: SybzComponentTheme
  showWordLimit?: boolean | string
  block?: boolean
  disPlaceholder?: string
  subAttrs?: Record<string, any>
  tooltipAttrs?: Record<string, any>
  hideTooltip?: boolean
  options?: any[]
  /** 在清空图标右侧显示搜索按钮，支持点击和 Enter 搜索 */
  search?: boolean
  /** debounced-input 事件的防抖时间；true 为 500ms，false 或 0 为立即触发 */
  debounce?: boolean | number
  /** 校验规则，写法同 s-form / el-form-item 的 rules；required: true 时显示红色星号 */
  rules?: SFormRule | SFormRule[]
  /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
  errorMode?: 'inline' | 'toast'
}

const props = withDefaults(defineProps<SInputProps>(), {
  required: false,
  compTitleStyle: undefined,
  topTitle: '',
  maxlength: undefined,
  hideMaxLengthError: false,
  maxLengthErrorText: '',
  size: '',
  theme: 'default',
  showWordLimit: false,
  block: false,
  // placeholder在disabled的情况下是不显示的. 如果想要在这种情况下显示placeholder, 那么就用这个属性
  disPlaceholder: '',
  subAttrs: () => ({}),
  tooltipAttrs: () => ({}),
  contentAttrs: () => ({}),
  hideTooltip: false,
  quickOptions: () => [],
  quickPosition: 'left',
  quickAttrs: () => ({}),
  // 适用于el-autocomplete
  options: undefined,
  content: '',
  dangerouslyUseHTMLString: true,
  search: false,
  debounce: 0,
  rules: () => [],
  errorMode: 'inline',
})
const emits = defineEmits<{
  'update:modelValue': [value: any]
  'debounced-input': [value: any]
  search: [value: any, event?: MouseEvent | KeyboardEvent]
  clear: []
  'quick-select': [value: any, option: SQuickFillOption, index: number]
}>()
const mergedProps = useGlobalComponentConfig('input', props)
const inputWidthStyle = useInputWidth(() => mergedProps.value.inputWidth)
const { style } = useStyleProps()
const restaurants = ref([])
const inputTooltipContent = ref('')
const inputTooltipDisabled = ref(true)
const inputTooltipVisible = ref(false)
const lastMaxLengthToastTime = ref(0)
const data = useVModel(props)
const inputMainRef = ref<HTMLElement | null>(null)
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
  label: () => (typeof attrs.title === 'string' ? attrs.title : undefined),
  messagePrefix: '请输入',
  runValidate: (trigger) => fieldValidatorRef.value?.validate(trigger) ?? Promise.resolve({ valid: true, message: '' }),
})
let debounceTimer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(debounceTimer))
const emitDebouncedInput = (value: unknown, immediate = false) => {
  clearTimeout(debounceTimer)
  const delay = mergedProps.value.debounce === true ? 500 : Number(mergedProps.value.debounce)
  if (immediate || !Number.isFinite(delay) || delay <= 0) {
    emits('debounced-input', value)
  } else {
    debounceTimer = setTimeout(() => emits('debounced-input', value), delay)
  }
}
const htmlStringEnabled = computed(() => Boolean(mergedProps.value.dangerouslyUseHTMLString))
const isClearable = computed(() => (attrs.clearable ?? mergedProps.value.clearable) !== false)
const isDisabled = computed(() => (attrs.disabled ?? mergedProps.value.disabled) === true || attrs.disabled === '')
const showTextareaClear = computed(
  () => attrs.type === 'textarea' && isClearable.value && Boolean(data.value) && !isDisabled.value,
)
const showSearchButton = computed(() => mergedProps.value.search && attrs.type !== 'textarea')

const quickOptions = computed<SQuickFillOption[]>(() =>
  (mergedProps.value.quickOptions ?? []).map((item: SQuickFillValue) => {
    const config = typeof item === 'object' && item !== null ? item : undefined
    const rawValue = config ? config.value : item

    return {
      label: config?.label ?? String(rawValue),
      value: rawValue,
      disabled: Boolean(config?.disabled),
    }
  }),
)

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
  modelValue: data.value,
  options: quickOptions.value,
  size: (mergedProps.value.size as 'small' | 'default' | 'large') || undefined,
  disabled: isDisabled.value,
  quickAttrs: mergedProps.value.quickAttrs,
}))

const handleQuickUpdate = (value: any) => {
  data.value = value
  handleChange()
  emitDebouncedInput(value, true)

  if (value === '' || value === null || value === undefined) {
    hideInputTooltip()
  }
}

const handleQuickSelect = (value: any, option: SQuickFillOption | undefined, index: number) => {
  emits('quick-select', value, option ?? { label: String(value), value }, index)
}

// `max-length` 未声明为 props 时会保留在 attrs 中；实例显式传入的值应覆盖全局配置。
const effectiveMaxLength = computed(
  () => attrs['max-length'] ?? attrs.maxLength ?? mergedProps.value.maxlength ?? mergedProps.value.maxLength,
)

const inputClass = computed(() => [
  attrs.class,
  {
    's-input--has-title': Boolean(attrs.title) && !slots.prepend,
    's-input--top-title': Boolean(mergedProps.value.topTitle),
    'is-disabled': isDisabled.value,
    's-input--chenghua': mergedProps.value.theme === 'chenghua',
    's-input--shijingshan': mergedProps.value.theme === 'shijingshan',
    's-input--sybz': mergedProps.value.theme === 'sybz',
    's-input--search': showSearchButton.value,
    's-input--textarea': attrs.type === 'textarea',
  },
])

const normalizedMaxLength = computed(() => {
  const maxLength = Number(effectiveMaxLength.value)
  return Number.isFinite(maxLength) && maxLength > 0 ? maxLength : 0
})

const maxLengthErrorMessage = computed(
  () => mergedProps.value.maxLengthErrorText || `输入长度不能超过${normalizedMaxLength.value}`,
)

const resolveMaxLengthValue = (value: unknown) => {
  if (value === null || value === undefined || !normalizedMaxLength.value) return value

  const text = String(value)

  if (text.length <= normalizedMaxLength.value) return value

  const nextValue = text.slice(0, normalizedMaxLength.value)

  if (!mergedProps.value.hideMaxLengthError) {
    const now = Date.now()

    if (now - lastMaxLengthToastTime.value > 800) {
      $toast.error(maxLengthErrorMessage.value)
      lastMaxLengthToastTime.value = now
    }
  }

  return nextValue
}

const handleInputUpdate = (value: unknown) => {
  const nextValue = resolveMaxLengthValue(value)
  data.value = nextValue
  if (nextValue !== value) {
    // 输入法提交标点时可能绕过原生 maxlength；模型值未变化时也要同步修正 DOM。
    const nativeInput = inputMainRef.value?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
    if (nativeInput) nativeInput.value = String(nextValue)
  }
  handleChange()
  emitDebouncedInput(nextValue, nextValue === '' || nextValue === null || nextValue === undefined)

  if (nextValue === '' || nextValue === null || nextValue === undefined) {
    hideInputTooltip()
  }
}

watch(
  () => mergedProps.value.options,
  (val) => {
    if (!val) {
      return
    }
    restaurants.value = val.map((v) => {
      if (getType(v) === 'object') {
        return v
      } else {
        return {
          value: v,
        }
      }
    })
  },
  {
    deep: true,
    immediate: true,
  },
)

const computedBoxStyle = computed(() => {
  const compTitleStyle: Record<string, any> = {
    padding: '0 8px',
    ...(mergedProps.value.compTitleStyle ?? {}),
  }

  if (compTitleStyle.width) {
    return {
      ...compTitleStyle,
      width: processWidth(compTitleStyle.width, true),
    }
  } else {
    return compTitleStyle
  }
})

function handlePlaceholder(): string {
  if (isDisabled.value) {
    return mergedProps.value.disPlaceholder
  }

  return typeof attrs.placeholder === 'string' ? attrs.placeholder : '请输入'
}
// 是否显示showWordLimit属性
function handleShowWordLimit() {
  if (typeof mergedProps.value.showWordLimit === 'boolean') {
    return mergedProps.value.showWordLimit
  }
  return mergedProps.value.showWordLimit === 'true'
}
// 如果是密码输入框, focus直接选中文本
function focusHandler(evt) {
  if (attrs.type === 'password') {
    evt.target.select()
  }
}
const hideInputTooltip = () => {
  inputTooltipVisible.value = false
  inputTooltipDisabled.value = true
  inputTooltipContent.value = ''
}

const getInputTooltipTarget = (target: HTMLElement | null) => {
  return (target?.closest('.el-input, .el-autocomplete, .el-textarea')?.querySelector('input, textarea') ||
    target) as HTMLElement | null
}

async function inputOnMouseOver(event) {
  if (mergedProps.value.hideTooltip) {
    hideInputTooltip()
    return
  }

  await nextTick()

  const target = getInputTooltipTarget(event.target as HTMLElement | null)
  const content = target?.textContent?.replace(/\s+/g, ' ').trim() || String(data.value ?? '')
  const canShow = !!target && !!content && target.offsetWidth + 4 < target.scrollWidth

  if (!canShow) {
    hideInputTooltip()
    return
  }

  inputTooltipContent.value = content
  inputTooltipDisabled.value = false
  inputTooltipVisible.value = true
}

const clearTextareaValue = () => {
  data.value = ''
  handleChange()
  emitDebouncedInput('', true)
  handleClear()
}

const handleClear = () => {
  hideInputTooltip()
  const listeners = instance?.vnode.props
  if (listeners?.onClear) {
    emits('clear')
  } else if (showSearchButton.value) {
    emits('search', '')
  }
}

const triggerSearch = (event: MouseEvent | KeyboardEvent) => {
  if (!showSearchButton.value || isDisabled.value) return
  if (
    event.type === 'keyup' &&
    ((event.target as HTMLElement)?.tagName !== 'INPUT' || (event as KeyboardEvent).isComposing)
  )
    return
  emits('search', data.value, event)
}

const showPassword = computed(() => {
  if (attrs.type === 'password' && attrs.showPassword !== false) {
    return true
  }
  return false
})

// 新增对el-auto-complete的支持
const querySearch = (queryString, cb) => {
  const results = queryString ? restaurants.value.filter(createFilter(queryString)) : restaurants.value
  cb(results)
}

const createFilter = (queryString: string) => {
  return (v) => {
    return v.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
  }
}

const mergedAttrs = computed(() => {
  const baseAttrs: Record<string, any> & { size?: InputSize } = {
    resize: 'none',
    rows: 2,
    clearable: true,
    size: normalizeInputSize(mergedProps.value.size),
    ...mergedProps.value,
  }
  // Vue 会将未声明的 `max-length` 保留在 attrs 中，传给 Element Plus 前统一转换成
  // `maxlength`；实例显式传入的值优先于组件及全局配置。
  baseAttrs.maxlength = effectiveMaxLength.value
  const merged = {
    ...baseAttrs,
    ...Object.entries(attrs).reduce(
      (obj, [key, value]) => {
        if (key !== 'class' && key !== 'style' && key !== 'maxlength' && key !== 'max-length' && key !== 'size') {
          obj[key] = value
        }
        return obj
      },
      {} as Record<string, any>,
    ),
  }
  if (attrs.type === 'textarea') {
    merged.clearable = false
  }
  delete merged.search
  delete merged.debounce
  delete merged.topTitle
  // 组件自有属性只由 s-input 消费，避免作为原生属性落到 input 上。
  delete merged.content
  delete merged.contentAttrs
  delete merged.tooltipAttrs
  delete merged.dangerouslyUseHTMLString
  delete merged.quickOptions
  delete merged.quickPosition
  delete merged.inputWidth
  delete merged.quickAttrs
  // 校验相关属性由组件自行处理，避免透传成原生属性。
  delete merged.rules
  delete merged.errorMode
  delete merged.required
  if (mergedProps.value.topTitle && !merged['aria-label']) {
    merged['aria-label'] = mergedProps.value.topTitle
  }
  return merged
})

const mergedStyle = computed(() => {
  const rawHeight =
    typeof attrs.style === 'object' && attrs.style ? (attrs.style as Record<string, unknown>).height : undefined
  const inputHeight =
    style.value.height ?? (typeof rawHeight === 'string' || typeof rawHeight === 'number' ? rawHeight : undefined)
  return {
    ...(inputHeight
      ? {
          '--s-input-height': inputHeight,
          '--el-input-height': inputHeight,
          '--s-input-search-button-height': `calc(${inputHeight} - 8px)`,
        }
      : {}),
    ...(typeof attrs.style === 'object' && attrs.style ? attrs.style : {}),
  }
})

// height 表示输入框本身的高度；quickPosition 为 top/bottom 时让根节点按内容撑开，
// 快速填充区额外占高，避免它挤占输入框高度造成重叠。
const rootStyle = computed(() => {
  if (!quickTop.value && !quickBottom.value) return style.value
  return { ...style.value, height: 'auto' }
})

defineExpose({
  validate,
  clearValidate,
})
</script>

<style lang="scss" scoped>
@use '../../../styles/mixins/field' as field;

.s-input {
  position: relative;
  display: inline-block;
  width: 100%;

  @include field.s-field-required;

  &.is-required.s-input--textarea::before {
    top: 8px;
    transform: none;
  }

  &.is-error:not(.s-input--top-title) {
    :deep(.el-input__wrapper),
    :deep(.el-input__wrapper:hover),
    :deep(.el-input__wrapper.is-focus),
    :deep(.el-textarea__inner),
    :deep(.el-textarea__inner:hover),
    :deep(.el-textarea__inner.is-focus) {
      box-shadow: 0 0 0 1px var(--el-color-danger) inset;
    }
  }

  .s-input__quick {
    display: flex;
    width: 100%;
  }

  .s-input__quick.is-top {
    margin-bottom: 8px;
  }

  .s-input__quick.is-bottom {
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

    &.is-required .s-input__row {
      position: relative;
      box-sizing: border-box;
      padding-left: 10px;

      &::before {
        @include field.s-field-star;
      }
    }
  }

  .s-input__row {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-width: 0;
    height: 100%;
  }

  &.has-quick-top,
  &.has-quick-bottom {
    display: flex;
    flex-direction: column;

    .s-input__quick {
      flex: none;
    }

    .s-input__row {
      flex: 0 0 auto;
      min-height: 0;
      height: auto;
    }
  }

  &.s-input--textarea .s-input__row {
    align-items: flex-start;
  }

  .s-input__main {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  &.s-input--top-title:hover {
    --s-top-title-border-color: var(--el-border-color-hover);
  }

  &.s-input--top-title:focus-within {
    --s-top-title-border-color: var(--el-color-primary);
  }

  // 禁用态：上边框标题降级为禁用描边色，hover 也不再高亮
  &.s-input--top-title.is-disabled,
  &.s-input--top-title.is-disabled:hover {
    --s-top-title-border-color: var(--el-disabled-border-color);
  }

  :deep(.el-autocomplete),
  :deep(.el-input),
  :deep(.el-textarea) {
    height: 100%;
  }

  :deep(.el-input__wrapper) {
    min-height: var(--s-input-height, var(--el-input-height));
  }

  &.s-input--top-title :deep(.el-input__wrapper) {
    box-shadow: none;
  }

  &.s-input--top-title :deep(.el-input.is-disabled .el-input__wrapper) {
    box-shadow: none;
  }

  &.s-input--top-title :deep(.el-textarea__inner) {
    box-shadow: none;
  }

  &.s-input--top-title :deep(.el-textarea.is-disabled .el-textarea__inner) {
    box-shadow: none;
  }

  // 禁用态同样不画内描边：输入框上沿正好落在嵌入式标题的文字中线上，
  // 保留内描边会让 1px 边框线从标题中间贯穿过去。
  &.s-input--top-title.is-disabled :deep(.el-input__wrapper),
  &.s-input--top-title.is-disabled :deep(.el-textarea__inner) {
    box-shadow: none;
  }

  :deep(.el-textarea__inner) {
    min-height: var(--s-input-height, auto);
  }

  // el-input的宽度会随着鼠标移入显示clearable而改变, 所以加下面这两行代码
  :deep(.el-input__suffix:not(.el-select .el-input__suffix)) {
    margin-left: -22px;
  }

  :deep(.el-input__inner:not(.el-select .el-input__inner)) {
    margin-right: 22px;
  }

  &.s-input--search {
    :deep(.el-input__wrapper) {
      padding: 0 4px 0 11px;
      border-radius: 9999px;
    }

    :deep(.el-input__suffix) {
      margin-left: 0;
    }

    :deep(.el-input__inner) {
      margin-right: 0;
    }

    :deep(.el-input__suffix-inner) {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    :deep(.el-input__clear) {
      order: 1;
      margin: 0;
    }
  }

  :deep(.el-textarea__inner) {
    padding-bottom: 20px;
  }

  :deep(.el-input-group__prepend),
  :deep(.el-input-group__append) {
    padding: 0 4px;
  }

  &.s-input--has-title :deep(.el-input-group__prepend) {
    padding: 0;
  }

  &:hover {
    .s-input__clear {
      display: block;
    }
  }

  .s-input__title {
    text-align: center;
  }

  .s-input__search-button {
    order: 2;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: auto;
    height: var(--s-input-search-button-height, calc(var(--el-input-height, var(--el-component-size, 32px)) - 8px));
    aspect-ratio: 1;
    margin: 4px 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: var(--el-color-primary);
    color: #fff;
    cursor: pointer;
    transition:
      background-color 0.2s,
      box-shadow 0.2s;

    &:hover:not(:disabled) {
      background: var(--el-color-primary-dark-2);
      box-shadow: 0 2px 8px rgb(0 0 0 / 12%);
    }

    &:focus-visible {
      outline: 2px solid var(--el-color-primary-light-3);
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  // 放在 top-title hover 规则之后，错误态才能覆盖悬停色。
  &.is-error.s-input--top-title {
    --s-top-title-border-color: var(--el-color-danger);
  }
}

.s-input .s-input__clear {
  position: absolute;
  right: 8px;
  // 覆盖 s-icon 的 top 定位，避免通用图标样式使清除按钮偏离中心。
  top: 50%;
  transform: translateY(-50%);
  display: none;
  width: 14px;
  height: 14px;
  color: var(--el-input-icon-color, var(--el-text-color-placeholder));
  cursor: pointer;

  &:hover {
    color: var(--el-input-clear-hover-color, var(--el-text-color-secondary));
  }
}
</style>
