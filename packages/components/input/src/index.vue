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
        <div
          ref="inputMainRef"
          class="s-input__main"
          :class="{
            'el-input-group--prepend': inputConfig.type !== 'textarea' && (attrs.title || slots.prepend || hasPrepend),
            'el-input-group--append': inputConfig.type !== 'textarea' && (slots.append || hasAppend),
            'el-input--small': normalizeInputSize(inputConfig.size) === 'small',
            'el-input--large': normalizeInputSize(inputConfig.size) === 'large',
          }"
          :style="inputWidthStyle"
          @mouseleave="hideInputTooltip"
        >
          <div
            v-if="inputConfig.type !== 'textarea' && (attrs.title || slots.prepend || hasPrepend)"
            ref="prependRef"
            class="el-input-group__prepend"
            :class="{ 's-input-group--slot': !!slots.prepend }"
          >
            <slot v-if="slots.prepend || hasPrepend" name="prepend">{{ mergedProps.prepend }}</slot>
            <div v-else :style="computedBoxStyle" class="s-input__title">{{ attrs.title }}</div>
          </div>
          <div class="s-input__control">
            <TopTitleOutline
              v-if="mergedProps.topTitle"
              :title="mergedProps.topTitle"
              :square-left="inputConfig.type !== 'textarea' && Boolean(attrs.title || slots.prepend || hasPrepend)"
              :square-right="inputConfig.type !== 'textarea' && Boolean(slots.append || hasAppend)"
            />
            <el-autocomplete
              v-if="mergedProps.options"
              :model-value="data"
              :fetch-suggestions="querySearch"
              :placeholder="handlePlaceholder()"
              :clearable="isClearable"
              v-bind="mergedAttrs"
              @clear="handleClear"
              @keyup.enter="triggerSearch"
              @mouseover="inputOnMouseOver($event)"
              @blur="handleBlur"
              @update:model-value="handleInputUpdate"
            >
              <template
                v-if="$slots.suffix || mergedProps.suffix || mergedProps.suffix === 0 || showSearchButton"
                #suffix
              >
                <slot name="suffix">{{ mergedProps.suffix }}</slot>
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
              <template v-if="$slots.prefix || mergedProps.prefix || mergedProps.prefix === 0" #prefix>
                <slot name="prefix">{{ mergedProps.prefix }}</slot>
              </template>
            </el-autocomplete>

            <el-input
              v-else
              :model-value="data"
              :placeholder="handlePlaceholder()"
              class="kd-ipt"
              :show-password="showPassword"
              :class="{ 'kd-textarea': inputConfig.type === 'textarea' }"
              v-bind="mergedAttrs"
              @clear="handleClear"
              @focus="focusHandler($event)"
              @keyup.enter="triggerSearch"
              @mouseover="inputOnMouseOver($event)"
              @blur="handleBlur"
              @update:model-value="handleInputUpdate"
            >
              <!-- 插槽默认内容 -->
              <slot />

              <!-- 前缀插槽 -->
              <template v-if="$slots.prefix || mergedProps.prefix || mergedProps.prefix === 0" #prefix>
                <slot name="prefix">{{ mergedProps.prefix }}</slot>
              </template>

              <!-- 后缀插槽 -->
              <template
                v-if="$slots.suffix || mergedProps.suffix || mergedProps.suffix === 0 || showSearchButton"
                #suffix
              >
                <slot name="suffix">{{ mergedProps.suffix }}</slot>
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
            </el-input>
            <s-icon v-if="showTextareaClear" icon="circle-close" class="s-input__clear" @click="clearTextareaValue" />
          </div>
          <div
            v-if="inputConfig.type !== 'textarea' && (slots.append || hasAppend)"
            ref="appendRef"
            class="el-input-group__append"
            :class="{ 's-input-group--slot': !!slots.append }"
          >
            <slot name="append">{{ mergedProps.append }}</slot>
          </div>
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
  SInputAttrs,
  SFormRule,
  SQuickFillOption,
  SQuickFillProps,
  SQuickFillValue,
  SybzComponentTheme,
} from '../../../types/component-props'
import {
  ref,
  computed,
  useAttrs,
  useSlots,
  watch,
  nextTick,
  getCurrentInstance,
  onBeforeUnmount,
  normalizeStyle,
} from 'vue'
import { useElementSize, useVModel } from '@vueuse/core'
import { processWidth, getType, $toast } from '@sybz-components/utils'
import { inputProps } from 'element-plus/es/components/input/src/input'
import type { InputPropsPublic } from 'element-plus/es/components/input/src/input'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import useFieldValidate from '@/hooks/useFieldValidate'
import { resolveStyleProps, STYLE_PROP_MAP, useStyleProps } from '@/hooks/useStyleProps'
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

type InputSize = Exclude<NonNullable<InputPropsPublic['size']>, ''>

const normalizeInputSize = (size: unknown): InputSize | undefined => {
  if (!inputProps.size.validator?.(size)) {
    return undefined
  }

  return size ? (size as InputSize) : undefined
}

interface SInputProps extends SFieldTipProps, Omit<SQuickFillProps, 'inputWidth'> {
  modelValue: any
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  compTitleStyle?: Record<string, any>
  /** 嵌在输入框上边框的标题，与左侧前缀 title 区分 */
  topTitle?: string
  /** 输入框外前置文本，同名插槽优先，此属性优先于 title；默认空字符串 */
  prepend?: string | number
  /** 输入框内前缀文本，同名插槽优先；默认空字符串 */
  prefix?: string | number
  /** 输入框内后缀文本，同名插槽优先；默认空字符串 */
  suffix?: string | number
  /** 输入框外后置文本，同名插槽优先；默认空字符串 */
  append?: string | number
  /** 最大输入长度；设置后默认显示已输入字数 / 最大字数 */
  maxlength?: string | number
  size?: InputSize | ''
  theme?: SybzComponentTheme
  /** 是否显示字数统计；设置 maxlength 时默认显示，可显式关闭 */
  showWordLimit?: boolean | string
  block?: boolean
  disPlaceholder?: string
  subAttrs?: Record<string, any>
  /** 内部输入组件的属性和样式；width 仅控制输入区，同名配置优先于外层；默认 {} */
  inputAttrs?: SInputAttrs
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
  prepend: '',
  prefix: '',
  suffix: '',
  append: '',
  maxlength: undefined,
  size: '',
  theme: 'default',
  showWordLimit: undefined,
  block: false,
  // placeholder在disabled的情况下是不显示的. 如果想要在这种情况下显示placeholder, 那么就用这个属性
  disPlaceholder: '',
  subAttrs: () => ({}),
  inputAttrs: () => ({}),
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
const { isMobile } = useMobile()
const normalizeInputAttrs = (source: Record<string, any>) =>
  Object.fromEntries(
    Object.entries(source).map(([key, value]) => [
      key === 'max-length' || key === 'maxLength'
        ? 'maxlength'
        : key.startsWith('aria-') || key.startsWith('data-')
          ? key
          : key.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()),
      value,
    ]),
  )
const inputConfig = computed(() => {
  const { class: _class, style: _style, ...forwardedAttrs } = attrs
  return {
    ...normalizeInputAttrs(mergedProps.value),
    ...normalizeInputAttrs(forwardedAttrs),
    ...normalizeInputAttrs(mergedProps.value.inputAttrs ?? {}),
  }
})
const inputStyle = computed(() => {
  const inlineStyle = normalizeStyle([mergedProps.value.inputAttrs?.style])
  return {
    ...resolveStyleProps(mergedProps.value.inputAttrs ?? {}, { theme: mergedProps.value.theme }),
    ...(typeof inlineStyle === 'object' ? inlineStyle : {}),
  }
})
const hasPrepend = computed(() => Boolean(mergedProps.value.prepend || mergedProps.value.prepend === 0))
const hasAppend = computed(() => Boolean(mergedProps.value.append || mergedProps.value.append === 0))
const prependRef = ref<HTMLElement | null>(null)
const appendRef = ref<HTMLElement | null>(null)
const { width: prependWidth } = useElementSize(prependRef, undefined, { box: 'border-box' })
const { width: appendWidth } = useElementSize(appendRef, undefined, { box: 'border-box' })
const inputControlWidthStyle = useInputWidth(() => inputStyle.value.width)
const inputWidthStyle = computed(() => {
  const style = inputControlWidthStyle.value
  if (!style?.width) return style
  // 外层包含两侧附加区，额外预留其宽度，保证 inputAttrs.width 只控制中间输入区。
  return { ...style, width: `calc(${style.width} + ${prependWidth.value + appendWidth.value}px)` }
})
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
const isClearable = computed(() => inputConfig.value.clearable !== false)
const isDisabled = computed(() => inputConfig.value.disabled === true || inputConfig.value.disabled === '')
const showTextareaClear = computed(
  () => inputConfig.value.type === 'textarea' && isClearable.value && Boolean(data.value) && !isDisabled.value,
)
const showSearchButton = computed(() => mergedProps.value.search && inputConfig.value.type !== 'textarea')

const quickOptions = computed<SQuickFillOption[]>(() =>
  (mergedProps.value.quickOptions ?? []).map((item: SQuickFillValue) => {
    const config = typeof item === 'object' && item !== null ? item : undefined
    const rawValue = config ? config.value : item

    return {
      label: config?.label ?? String(rawValue),
      value: rawValue,
      disabled: Boolean(config?.disabled),
      icon: config?.icon,
      iconAttrs: config?.iconAttrs,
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
  size: normalizeInputSize(inputConfig.value.size),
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

const effectiveMaxLength = computed(() => inputConfig.value.maxlength)

const inputClass = computed(() => [
  attrs.class,
  {
    's-input--has-title': Boolean(attrs.title) && !slots.prepend && !hasPrepend.value,
    's-input--top-title': Boolean(mergedProps.value.topTitle),
    'is-disabled': isDisabled.value,
    's-input--chenghua': mergedProps.value.theme === 'chenghua',
    's-input--shijingshan': mergedProps.value.theme === 'shijingshan',
    's-input--sybz': mergedProps.value.theme === 'sybz',
    's-input--search': showSearchButton.value,
    's-input--textarea': inputConfig.value.type === 'textarea',
    's-is-mobile': isMobile.value,
  },
])

const normalizedMaxLength = computed(() => {
  const maxLength = Number(effectiveMaxLength.value)
  return Number.isFinite(maxLength) && maxLength > 0 ? maxLength : 0
})

const resolveMaxLengthValue = (value: unknown) => {
  if (value === null || value === undefined || !normalizedMaxLength.value) return value

  const text = String(value)

  if (text.length <= normalizedMaxLength.value) return value

  const nextValue = text.slice(0, normalizedMaxLength.value)

  const now = Date.now()

  if (now - lastMaxLengthToastTime.value > 800) {
    $toast.error(`输入长度不能超过${normalizedMaxLength.value}`)
    lastMaxLengthToastTime.value = now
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

  return typeof inputConfig.value.placeholder === 'string' ? inputConfig.value.placeholder : '请输入'
}
function handleShowWordLimit() {
  if (inputConfig.value.showWordLimit == null) {
    return effectiveMaxLength.value != null
  }
  if (typeof inputConfig.value.showWordLimit === 'boolean') {
    return inputConfig.value.showWordLimit
  }
  return inputConfig.value.showWordLimit === 'true'
}
// 如果是密码输入框, focus直接选中文本
function focusHandler(evt) {
  if (inputConfig.value.type === 'password') {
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

const clearTextareaValue = (event?: MouseEvent) => {
  data.value = ''
  handleChange()
  emitDebouncedInput('', true)
  for (const callback of [inputConfig.value.onClear].flat()) {
    if (typeof callback === 'function') callback(event)
  }
  handleClear()
}

const handleClear = () => {
  hideInputTooltip()
  const listeners = instance?.vnode.props
  if (listeners?.onClear || inputConfig.value.onClear) {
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

const showPassword = computed(() => inputConfig.value.showPassword ?? inputConfig.value.type === 'password')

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
  const merged: Record<string, any> = {
    resize: 'none',
    rows: 2,
    clearable: true,
    ...inputConfig.value,
    size: normalizeInputSize(inputConfig.value.size),
    placeholder: handlePlaceholder(),
    showWordLimit: handleShowWordLimit(),
  }
  const { width: _width, ...innerStyle } = inputStyle.value
  merged.style = innerStyle
  for (const key of Object.keys(STYLE_PROP_MAP)) delete merged[key]
  // v-model 由 s-input 统一管理，宽度由外层组合区预留。
  delete merged.modelValue
  delete merged.inputAttrs
  if (inputConfig.value.type === 'textarea') merged.clearable = false
  delete merged.search
  delete merged.debounce
  delete merged.topTitle
  delete merged.prepend
  delete merged.prefix
  delete merged.suffix
  delete merged.append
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
    inputStyle.value.height ??
    style.value.height ??
    (typeof rawHeight === 'string' || typeof rawHeight === 'number' ? rawHeight : undefined)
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

  // 移动端默认占满一行，显式传入的 width / w 仍以内联样式为准。
  &.s-is-mobile {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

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
    --el-input-border-color: var(--el-border-color);
    --el-input-border-radius: var(--el-border-radius-base);
    position: relative;
    display: flex;
    align-items: stretch;
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  .s-input__control {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  .el-input-group--prepend > .s-input__control :deep(.el-input__wrapper) {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  .el-input-group--append > .s-input__control :deep(.el-input__wrapper) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  &.s-input--top-title .s-input__control:hover {
    --s-top-title-border-color: var(--el-border-color-hover);
  }

  &.s-input--top-title .s-input__control:focus-within {
    --s-top-title-border-color: var(--el-color-primary);
  }

  // 禁用态：上边框标题降级为禁用描边色，hover 也不再高亮
  &.s-input--top-title.is-disabled .s-input__control,
  &.s-input--top-title.is-disabled .s-input__control:hover {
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

  // clear 图标和自定义后缀排在同一个容器里，补间距避免两者贴在一起。
  :deep(.el-input__suffix-inner) {
    display: flex;
    align-items: center;
    gap: 6px;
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
    flex-shrink: 0;
    padding: 0 4px;
  }

  :deep(.el-input-group__prepend.s-input-group--slot),
  :deep(.el-input-group__append.s-input-group--slot) {
    padding: 0 20px;
  }

  // 插槽内的按钮、选择器贴合 group 外沿，并使用和输入框一致的外侧圆角。
  :deep(.el-input-group__prepend > .el-button),
  :deep(.el-input-group__append > .el-button) {
    border-radius: inherit;
  }

  :deep(.el-input-group__prepend > .el-select),
  :deep(.el-input-group__append > .el-select) {
    border-radius: inherit;

    .el-select__wrapper {
      border-radius: inherit;
    }
  }

  // s-select 自身是 s-input 的插槽根节点，抵消 group 内边距后它才能与输入框无缝拼接。
  :deep(.el-input-group__prepend > .s-select),
  :deep(.el-input-group__append > .s-select) {
    margin: 0 -20px;
    border-radius: inherit;

    .s-select__row,
    .s-select__tooltip-trigger,
    .s-select__select-box {
      border-radius: inherit;
    }

    .el-select {
      margin: 0;
      border-radius: inherit;
    }

    .el-select__wrapper {
      border-radius: inherit;
    }

    // s-select 有上下快捷按钮时，中间选择框的右侧由快捷按钮收口，不应再继承 group 圆角。
    &.has-quick .el-select__wrapper {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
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
  &.is-error.s-input--top-title .s-input__control {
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
