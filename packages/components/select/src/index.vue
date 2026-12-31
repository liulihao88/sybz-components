<template>
  <div
    class="s-select"
    :style="[selectStyle, style]"
    :class="[
      sizeClass,
      themeClass,
      fieldClass,
      {
        'is-required': mergedProps.required,
        's-select--theme': !!themeClass,
        'has-title': mergedProps.title,
        'has-quick': resolvedShowQuick,
        'is-disabled': parseDisabled,
        'is-loading': isLoading,
        'is-multiple': multiple,
        'has-custom-height': mergedProps.height,
        's-select--top-title': !!mergedProps.topTitle,
        's-select--empty-highlighted': isEmpty(sOptions, true) && mergedProps.emptyColor,
        'has-quick-top': quickTop,
        'has-quick-bottom': quickBottom,
        's-is-mobile': isMobile,
      },
    ]"
  >
    <div v-if="quickTop" class="s-select__quick is-top">
      <QuickFill v-bind="quickFillProps" @select="handleQuickSelect" />
    </div>
    <div class="s-select__row">
      <span v-if="quickLeft" class="s-select__quick is-left">
        <QuickFill v-bind="quickFillProps" @select="handleQuickSelect" />
      </span>
      <s-comp-title v-bind="compTitleProps" />
      <el-tooltip
        v-bind="mergedTooltipAttrs"
        :content="selectTooltipContent"
        :disabled="!mergedProps.showTooltip || selectTooltipDisabled"
        :visible="selectTooltipVisible"
        :persistent="false"
        transition="s-select-tooltip-no-transition"
      >
        <div
          class="s-select__tooltip-trigger"
          :style="inputWidthStyle"
          @mouseenter="handleHoverEnter"
          @mouseleave="handleTriggerMouseLeave"
          @mouseover="updateSelectTooltip"
        >
          <TopTitleOutline
            v-if="mergedProps.topTitle"
            :title="mergedProps.topTitle"
            :square-left="Boolean(mergedProps.title)"
            :square-right="resolvedShowQuick"
          />
          <el-select
            ref="selectRef"
            v-model="childSelectedValue"
            class="s-select__select"
            :class="isEmpty(sOptions, true) && emptyColor ? 's-select__empty' : ''"
            :placeholder="selectPlaceholder"
            :popper-class="selectPopperClass"
            :multiple="multiple"
            :loading="isLoading"
            v-bind="selectAttrs"
            @blur="handleBlur"
            @clear="hideSelectTooltip"
            @change="changeHandler"
            @visible-change="handleSelectVisibleChange"
          >
            <template v-if="mergedProps.showPrefix" #prefix>
              <slot name="prefix">
                <span v-if="Array.isArray(childSelectedValue)" class="s-select__fraction">
                  <span class="s-select__fraction-text">{{ childSelectedValue.length }}</span>
                  <span class="s-select__fraction-line"></span>
                  <span class="s-select__fraction-text">{{ sOptions.length }}</span>
                </span>
                <span v-else class="s-select__fraction-text s-select__fraction-text--absolute">
                  {{ sOptions.length }}
                </span>
              </slot>
            </template>
            <template v-if="$slots.label" #label="arg">
              <slot name="label" v-bind="arg" />
            </template>
            <template v-if="$slots.header || (multiple && mergedProps.showAll && sOptions.length > 0)" #header>
              <div v-if="$slots.header" class="s-select__custom-header"><slot name="header" /></div>
              <div
                v-if="multiple && mergedProps.showAll && sOptions.length > 0"
                class="s-select__bulk-actions"
                @click="selectAll(!selectChecked)"
              >
                <el-checkbox
                  v-model="selectChecked"
                  :indeterminate="indeterminate"
                  class="s-select__all-select"
                  @click.stop
                  @change="selectAll"
                >
                  全选
                </el-checkbox>
                <s-button type="text" size="small" class="reverse-select" h @click.stop="reverseSelect">反选</s-button>
              </div>
            </template>
            <template v-for="(arg, name, index) in noDefaultSlots" #[name]>
              <slot :name="name" v-bind="arg" :index="index" />
            </template>

            <slot v-if="sOptions.length === 0" :options="sOptions" :item="{}" />
            <template v-else>
              <el-option
                v-for="(item, index) in sOptions"
                :key="getOptionKey(item, index)"
                :label="getOptionLabel(item, index)"
                :value="getOptionValue(item)"
                :disabled="getOptionDisabled(item, index)"
                @click="handleOptionClick(item, index)"
              >
                <slot :options="sOptions" :item="item" />
              </el-option>
            </template>
          </el-select>
          <el-icon v-if="isLoading" class="s-select__loading" aria-label="加载中"><Loading /></el-icon>
        </div>
      </el-tooltip>

      <span v-if="resolvedShowQuick" class="s-select__select-box" @mousedown.prevent>
        <span class="s-select__select-box__inner">
          <s-icon icon="ArrowUp" :size="quickIconSize" :disabled="quickDisabled" @click="quickSelect(false)" />
          <div class="s-select__divider" />
          <s-icon icon="ArrowDown" :size="quickIconSize" :disabled="quickDisabled" @click="quickSelect(true)" />
        </span>
      </span>
      <span v-if="quickRight" class="s-select__quick is-right">
        <QuickFill v-bind="quickFillProps" @select="handleQuickSelect" />
      </span>
      <span v-if="mergedProps.content" class="s-select__tip">
        <FieldTip
          :content="mergedProps.content"
          :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
          :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
          :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
        />
      </span>
    </div>
    <div v-if="quickBottom" class="s-select__quick is-bottom">
      <QuickFill v-bind="quickFillProps" @select="handleQuickSelect" />
    </div>
    <FieldValidator
      v-if="standalone && normalizedRules.length"
      ref="fieldValidatorRef"
      :model-value="childSelectedValue"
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
import { ref, getCurrentInstance, useAttrs, watch, useSlots, computed, nextTick, onBeforeUnmount } from 'vue'
import { processWidth, isEmpty } from '@sybz-components/utils'
import { ElSelect, useFormSize } from 'element-plus'
import { Loading } from '@element-plus/icons-vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import useFieldValidate from '@/hooks/useFieldValidate'
import { useStyleProps } from '@/hooks/useStyleProps'
import TopTitleOutline from '../../common/TopTitleOutline.vue'
import FieldValidator from '../../common/FieldValidator.vue'
import FieldTip from '../../common/FieldTip.vue'
import QuickFill from '../../common/QuickFill.vue'

defineOptions({
  name: 'SSelect',
})

interface SSelectOptionContext {
  option: SelectOption
  index: number
  value: unknown
}

interface SSelectChangeContext {
  value: unknown
  label: unknown
  option: SelectOption | SelectOption[] | undefined
  index: number | number[] | undefined
}
const attrs = useAttrs()
const emits = defineEmits<{
  changeSelect: [context: SSelectChangeContext]
  'update:modelValue': [value: unknown]
  change: [value: unknown]
  'quick-select': [value: unknown, option: SQuickFillOption, index: number]
}>()
const slots = useSlots()
const noDefaultSlots = computed<Record<string, any>>(() => {
  const copySlots = { ...slots } as Record<string, any>
  delete copySlots.default
  delete copySlots.label
  delete copySlots.header
  return copySlots
})

interface SelectProps extends SFieldTipProps, SQuickFillProps {
  modelValue?: any[] | string | number
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  value?: string
  label?: string | string[]
  options?: any[]
  type?: string
  /** 基础类型选项简写，等价于 type="simple" */
  simple?: boolean
  multiple?: boolean
  showAll?: boolean
  showPrefix?: boolean
  /** 是否显示上下快速切换按钮，默认 true；移动端未指定时默认 false，空选项时仍显示 */
  showQuick?: boolean
  /** 再次选择当前值时是否触发 change / changeSelect，默认 false */
  emitChangeOnSame?: boolean
  size?: string
  theme?: SybzComponentTheme
  title?: string
  /** 嵌在选择框上边框的标题，与左侧前缀 title 区分 */
  topTitle?: string
  compTitleStyle?: Record<string, any>
  connect?: string
  customLabel?: (context: SSelectOptionContext) => string
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  /** 选项为空时的占位文案，默认 暂无数据 */
  emptyPlaceholder?: string
  disPlaceholder?: string
  customDisabled?: (context: SSelectOptionContext) => boolean | null
  url?: string | ((...args: any[]) => any)
  urlParams?: Record<string, any>
  optionsExpression?: string
  emptyColor?: boolean
  showTooltip?: boolean
  /** 选中项溢出提示的 tooltip 属性 */
  tooltipAttrs?: Record<string, any>
  /** 下拉展开触发方式：click 点击展开，hover 鼠标移入展开、移出收起，focus 聚焦时展开；默认 click */
  trigger?: 'click' | 'hover' | 'focus'
  loading?: boolean
  /** 校验规则，写法同 s-form / el-form-item 的 rules；required: true 时显示红色星号 */
  rules?: SFormRule | SFormRule[]
  /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
  errorMode?: 'inline' | 'toast'
}

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: undefined,
  required: false,
  value: 'value',
  label: 'label',
  options: () => [],
  // 是简单的options 还是复杂options。默认复杂
  type: '', // 简单选项'simple',
  simple: false,
  // 是否多选
  multiple: false,
  showAll: true,
  showPrefix: false,
  showQuick: undefined,
  emitChangeOnSame: false,
  size: '',
  theme: 'default',
  title: '',
  topTitle: '',
  compTitleStyle: undefined,

  // 如果label显示多个参数的连接符
  connect: '/',
  // 自定义label显示多个参数的函数
  width: '',
  height: '',
  // placeholder在disabled的情况下是不显示的. 如果想要在这种情况下显示placeholder, 那么就用这个属性
  emptyPlaceholder: '暂无数据',
  disPlaceholder: '',
  url: '',
  urlParams: () => ({}),
  optionsExpression: '',
  emptyColor: false,
  showTooltip: true,
  tooltipAttrs: () => ({}),
  trigger: 'click',
  contentAttrs: () => ({}),
  content: '',
  dangerouslyUseHTMLString: true,
  loading: false,
  rules: () => [],
  errorMode: 'inline',
})
const mergedProps = useGlobalComponentConfig('select', props)
const { isMobile } = useMobile()
const inputWidthStyle = useInputWidth(() => mergedProps.value.inputWidth)
const isLoading = computed(() => mergedProps.value.loading === true)
const isSimple = computed(() => props.simple || props.type === 'simple')
const resolvedShowQuick = computed(() => mergedProps.value.showQuick ?? !isMobile.value)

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
const hasQuick = computed(() => !mergedProps.value.multiple && quickOptions.value.length > 0)
const quickLeft = computed(() => hasQuick.value && quickPosition.value === 'left')
const quickRight = computed(() => hasQuick.value && quickPosition.value === 'right')
const quickTop = computed(() => hasQuick.value && quickPosition.value === 'top')
const quickBottom = computed(() => hasQuick.value && quickPosition.value === 'bottom')

const quickFillProps = computed(() => ({
  modelValue: childSelectedValue.value,
  options: quickOptions.value,
  size: (mergedProps.value.size as 'small' | 'default' | 'large') || undefined,
  disabled: parseDisabled.value || isLoading.value,
  quickAttrs: mergedProps.value.quickAttrs,
}))

const handleQuickSelect = (value: unknown, option: SQuickFillOption | undefined, index: number) => {
  if (mergedProps.value.multiple) return

  changeHandler(value)
  emits('quick-select', value, option ?? { label: String(value), value }, index)
}
const { style } = useStyleProps()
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

type SelectOption = Record<string, any> | string | number | boolean
type SelectModelValue = any[] | string | number | undefined
type InlineOption = {
  value: unknown
  isDisabled?: boolean | { value?: boolean }
  states?: { groupDisabled?: boolean }
}
type SelectRef = {
  $el?: HTMLElement
  $emit?: (...args: any[]) => void
  optionsArray?: InlineOption[] | { value?: InlineOption[] }
  toggleMenu?: () => void
  dropdownMenuVisible?: boolean
  popperRef?: HTMLElement | { value?: HTMLElement }
}

const sOptions = ref<SelectOption[]>(props.options)

watch(
  () => props.options,
  (val) => {
    sOptions.value = val
  },
  {
    deep: true,
    immediate: true,
  },
)

const selectRef = ref<SelectRef | null>(null)
const selectTooltipContent = ref('')
const selectTooltipDisabled = ref(true)
const selectTooltipVisible = ref(false)
const mergedTooltipAttrs = computed(() => {
  const {
    dangerouslyUseHTMLString,
    rawContent,
    'raw-content': rawContentKebab,
    ...overflowAttrs
  } = mergedProps.value.tooltipAttrs ?? {}
  const htmlStringEnabled = mergedProps.value.dangerouslyUseHTMLString ?? dangerouslyUseHTMLString

  return {
    ...overflowAttrs,
    rawContent: Boolean(htmlStringEnabled || rawContent || rawContentKebab),
  }
})

const selectAttrs = computed<Record<string, any>>(() => {
  const nextAttrs = Object.entries(attrs).reduce<Record<string, any>>((obj, [key, value]) => {
    if (!['class', 'style', 'popper-class', 'popperClass', 'placeholder'].includes(key)) {
      obj[key] = value
    }
    return obj
  }, {})

  // 包装组件自行处理的属性不重复透传，其余 Element Plus 属性可从全局 select 配置进入。
  const controlledProps = new Set([
    'modelValue',
    'options',
    'multiple',
    'size',
    'placeholder',
    'popperClass',
    'loading',
  ])
  Object.keys(ElSelect.props).forEach((key) => {
    const kebabKey = key.replace(/\B([A-Z])/g, '-$1').toLowerCase()
    if (controlledProps.has(key) || key in nextAttrs || kebabKey in nextAttrs) return
    if (mergedProps.value[key] !== undefined) nextAttrs[key] = mergedProps.value[key]
  })

  const focusTrigger = mergedProps.value.trigger === 'focus'
  if (focusTrigger) {
    delete nextAttrs['automatic-dropdown']
    delete nextAttrs.automaticDropdown
  }

  return {
    clearable: mergedProps.value.clearable ?? true,
    disabled: mergedProps.value.disabled,
    filterable: true,
    size: mergedProps.value.size || undefined,
    ...nextAttrs,
    ...(focusTrigger ? { automaticDropdown: true } : {}),
    ...(mergedProps.value.topTitle && !nextAttrs['aria-label'] ? { 'aria-label': mergedProps.value.topTitle } : {}),
  }
})

const hideSelectTooltip = () => {
  selectTooltipVisible.value = false
  selectTooltipDisabled.value = true
}

// vue3 v-model简写
const childSelectedValue = computed<SelectModelValue>({
  get() {
    // 如果是多选, 且props.modelValue是空, 那么返回空数组.
    if (isEmpty(props.modelValue, true) && props.multiple) {
      return []
    }
    return props.modelValue
  },
  set(val) {
    emits('update:modelValue', val)
  },
})
const isRecordOption = (item: SelectOption): item is Record<string, any> => {
  return item !== null && typeof item === 'object' && !Array.isArray(item)
}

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
  messagePrefix: '请选择',
  runValidate: (trigger) => fieldValidatorRef.value?.validate(trigger) ?? Promise.resolve({ valid: true, message: '' }),
})

const getModelValueArray = () => {
  return Array.isArray(props.modelValue) ? props.modelValue : []
}

const getOptionProp = (item: SelectOption, prop: string | undefined) => {
  if (!prop || !isRecordOption(item)) {
    return undefined
  }
  return item[prop]
}

const handleDifValue = (item: SelectOption) => {
  return isSimple.value ? item : getOptionProp(item, props.value)
}

const getOptionValue = (item: SelectOption) => handleDifValue(item)

const getOptionDisabled = (option: SelectOption, index: number) => {
  if (typeof props.customDisabled !== 'function') return false
  return props.customDisabled({ option, index, value: getOptionValue(option) }) ?? false
}

const disOptions = computed(() => {
  return sOptions.value.filter((option, index) => !getOptionDisabled(option, index))
})

const inlineOptions = computed<InlineOption[]>(() => {
  const options = selectRef.value?.optionsArray
  if (Array.isArray(options)) return options
  return Array.isArray(options?.value) ? options.value : []
})

const isInlineOptionDisabled = (option: InlineOption) => {
  const disabled = typeof option.isDisabled === 'object' ? option.isDisabled?.value : option.isDisabled
  return Boolean(disabled || option.states?.groupDisabled)
}

const quickOptionValues = computed(() => {
  if (sOptions.value.length > 0) return disOptions.value.map((option) => handleDifValue(option))
  return inlineOptions.value.filter((option) => !isInlineOptionDisabled(option)).map((option) => option.value)
})

const getOptionLabel = (option: SelectOption, index: number): string | number => {
  const label = isSimple.value ? option : handleLabel(option, index)
  return typeof label === 'number' || typeof label === 'string' ? label : String(label ?? '')
}

const getOptionKey = (item: SelectOption, index: number) => {
  const value = getOptionValue(item)
  return typeof value === 'number' || typeof value === 'string' ? value : index
}

const parseDisabled = computed(() => {
  // 检查直接传入的disabled属性
  const directDisabled = attrs.disabled === '' || !!(attrs.disabled ?? mergedProps.value.disabled)

  // 查找祖先组件是否有disabled状态
  let ancestorDisabled = false
  let parent = getCurrentInstance()?.parent
  while (parent && !ancestorDisabled) {
    // 检查父组件实例是否有disabled属性
    if (parent.type?.name !== 'SConfigProvider' && parent.props?.disabled !== undefined && parent.type?.name) {
      ancestorDisabled = parent.props.disabled === '' || !!parent.props.disabled
    }
    // 检查父组件类型是否为禁用状态的容器（如form）
    if (parent.type?.name === 'ElForm' && parent.props?.disabled) {
      ancestorDisabled = true
    }
    parent = parent.parent
  }

  return directDisabled || ancestorDisabled
})
const quickDisabled = computed(() => parseDisabled.value || isLoading.value)

// hover 展开：移出选择框和下拉层后延迟收起，避免鼠标从选择框移入下拉层时被立即关闭
const HOVER_CLOSE_DELAY = 120
let hoverCloseTimer: ReturnType<typeof setTimeout> | undefined
let hoverPopperEl: HTMLElement | null = null

const isHoverTrigger = computed(() => mergedProps.value.trigger === 'hover')

const getSelectInstance = () => selectRef.value

const resolvePopperElement = (): HTMLElement | null => {
  const popper = getSelectInstance()?.popperRef
  if (popper instanceof HTMLElement) return popper
  return (popper?.value as HTMLElement | undefined) ?? null
}

const clearHoverClose = () => {
  if (!hoverCloseTimer) return
  clearTimeout(hoverCloseTimer)
  hoverCloseTimer = undefined
}

const openSelectMenu = () => {
  const select = getSelectInstance()
  if (!select || select.dropdownMenuVisible) return
  select.toggleMenu?.()
}

const closeSelectMenu = () => {
  const select = getSelectInstance()
  if (!select?.dropdownMenuVisible) return
  select.toggleMenu?.()
}

function handlePopperEnter() {
  clearHoverClose()
}

function handleHoverLeave() {
  if (!isHoverTrigger.value) return
  clearHoverClose()
  hoverCloseTimer = setTimeout(() => {
    hoverCloseTimer = undefined
    if (hoverPopperEl?.matches(':hover')) return
    closeSelectMenu()
  }, HOVER_CLOSE_DELAY)
}

function detachPopperHover() {
  if (!hoverPopperEl) return
  hoverPopperEl.removeEventListener('mouseenter', handlePopperEnter)
  hoverPopperEl.removeEventListener('mouseleave', handleHoverLeave)
  hoverPopperEl = null
}

async function attachPopperHover() {
  if (!isHoverTrigger.value) return
  await nextTick()
  const popper = resolvePopperElement()
  if (!popper || popper === hoverPopperEl) return
  detachPopperHover()
  hoverPopperEl = popper
  popper.addEventListener('mouseenter', handlePopperEnter)
  popper.addEventListener('mouseleave', handleHoverLeave)
}

function handleHoverEnter() {
  if (!isHoverTrigger.value || parseDisabled.value || isLoading.value) return
  clearHoverClose()
  openSelectMenu()
}

function handleTriggerMouseLeave() {
  hideSelectTooltip()
  handleHoverLeave()
}

function handleSelectVisibleChange(visible: boolean) {
  if (!isHoverTrigger.value) return
  if (visible) void attachPopperHover()
  else detachPopperHover()
}

watch(isHoverTrigger, (isHover) => {
  if (isHover) {
    if (getSelectInstance()?.dropdownMenuVisible) void attachPopperHover()
    return
  }
  clearHoverClose()
  detachPopperHover()
})

onBeforeUnmount(() => {
  clearHoverClose()
  detachPopperHover()
})

// 设置半选
const indeterminate = computed({
  get() {
    const _deval = props.modelValue
    if (!Array.isArray(_deval)) return false
    return _deval.length !== disOptions.value.length && _deval.length !== 0
  },
  set(val) {
    return Boolean(val)
  },
})
// 设置全选
const selectChecked = computed({
  get() {
    const _deval = props.modelValue
    return Array.isArray(_deval) && _deval.length === disOptions.value.length
  },
  set(val) {
    return Boolean(val)
  },
})
// 点击全选
const selectAll = (val: any) => {
  if (val) {
    const selectedAllValue = disOptions.value.map((item) => {
      return handleDifValue(item)
    })
    changeMulty(selectedAllValue)
  } else {
    changeMulty([])
  }
}

// 反选
const reverseSelect = () => {
  const noSelectedValue = disOptions.value
    .filter((v) => {
      return !getModelValueArray().includes(handleDifValue(v))
    })
    .map((v) => handleDifValue(v))
  changeMulty(noSelectedValue)
}

const effectiveSize = useFormSize(
  computed(() => {
    const size = mergedProps.value.size
    return size === 'large' || size === 'small' || size === 'default' ? size : undefined
  }),
)
const mergedSize = computed(() => effectiveSize.value || 'default')
const sizeClass = computed(() => {
  return `s-select--${mergedSize.value}`
})
const quickIconBaseSize = computed(() => (mergedSize.value === 'small' ? 10 : 14))
const quickIconSize = computed(() => 'var(--s-select-quick-icon-size)')
const getCompactIconSize = (height: string) => {
  const heightNumber = Number.parseFloat(height)

  if (!Number.isNaN(heightNumber) && height.endsWith('px')) {
    return `${Math.max(4, Math.min(quickIconBaseSize.value, (heightNumber - 2) / 2))}px`
  }

  return `clamp(4px, calc((${height} - 2px) / 2), ${quickIconBaseSize.value}px)`
}
const selectStyle = computed(() => {
  const style: Record<string, any> = {
    ...processWidth(mergedProps.value.width),
    '--s-select-quick-icon-size': `${quickIconBaseSize.value}px`,
  }

  if (mergedProps.value.height) {
    const selectHeight = processWidth(mergedProps.value.height, true)
    style['--s-select-control-height'] = selectHeight
    if (!quickTop.value && !quickBottom.value) {
      style.height = selectHeight
    }
    // 百分比只用于外层高度，避免内部最小高度重复解析及字号使用百分比计算。
    const isPercentageHeight = selectHeight.includes('%')
    const minHeight = isPercentageHeight ? '0px' : selectHeight
    style.minHeight = minHeight
    style['--s-select-min-height'] = minHeight
    style['--el-input-height'] = minHeight
    if (!isPercentageHeight) {
      style['--s-select-title-font-size'] = `clamp(8px, calc(${selectHeight} - 8px), 14px)`
      style['--s-select-quick-icon-size'] = getCompactIconSize(selectHeight)
    }
  }

  return style
})
const themeClass = computed(() => {
  if (mergedProps.value.theme === 'chenghua') return 's-select--chenghua'
  if (mergedProps.value.theme === 'shijingshan') return 's-select--shijingshan'
  if (mergedProps.value.theme === 'sybz') return 's-select--sybz'
  return ''
})
const inheritedPopperClass = computed(() => {
  return [attrs['popper-class'], attrs.popperClass].filter((item) => typeof item === 'string' && item.trim()).join(' ')
})
const selectPopperClass = computed(() => {
  return [
    's-select__multiple-checkbox',
    inheritedPopperClass.value,
    isMobile.value ? 's-is-mobile' : '',
    mergedProps.value.theme === 'chenghua' ? 's-select__popper--chenghua' : '',
    mergedProps.value.theme === 'shijingshan' ? 's-select__popper--shijingshan' : '',
    mergedProps.value.theme === 'sybz' ? 's-select__popper--sybz' : '',
  ]
    .filter(Boolean)
    .join(' ')
})

const selectPlaceholder = computed(() => {
  if (isLoading.value && sOptions.value.length === 0 && inlineOptions.value.length === 0) return '加载中...'
  if (sOptions.value.length === 0 && inlineOptions.value.length === 0) {
    return mergedProps.value.emptyPlaceholder
  }
  let res = parseDisabled.value ? mergedProps.value.disPlaceholder : attrs.placeholder || '请选择'
  return typeof res === 'string' ? res : String(res ?? '')
})

const getTooltipTarget = () => {
  if (props.multiple) {
    return null
  }
  const selectEl = selectRef.value?.$el
  if (!selectEl) {
    return null
  }
  return selectEl.querySelector('.el-select__placeholder:not(.is-transparent)')
}

const updateSelectTooltip = async () => {
  if (!mergedProps.value.showTooltip) {
    hideSelectTooltip()
    return
  }

  await nextTick()
  const target = getTooltipTarget() as HTMLElement | null
  const content = target?.textContent?.replace(/\s+/g, ' ').trim() || ''
  const canShow = !!target && !!content && target.scrollWidth > target.clientWidth

  if (!canShow) {
    hideSelectTooltip()
    return
  }

  selectTooltipContent.value = content
  selectTooltipDisabled.value = false
  selectTooltipVisible.value = true
}
// 将label作为多个值连接起来。 比如 admin/管理员, 这是两个属性拼接出来的
function handleLabel(option: SelectOption, index = sOptions.value.indexOf(option)) {
  // 如果customLabel是函数就执行customLabel的函数去处理label显示
  if (typeof props.customLabel === 'function') {
    return props.customLabel({ option, index, value: getOptionValue(option) })
  } else {
    // 如果label是数组, 就拼接数组。
    if (Array.isArray(props.label)) {
      let str = ''
      props.label.forEach((v) => {
        str += getOptionProp(option, v) + props.connect
      })
      let res = str.slice(0, -1)
      return res
    } else {
      // 直接显示label
      return getOptionProp(option, props.label)
    }
  }
}

const quickSelect = (isPlus: boolean) => {
  const values = quickOptionValues.value
  if (quickDisabled.value || values.length === 0) {
    return
  }
  let nextIdx = isPlus ? 0 : values.length - 1
  if (isEmpty(props.modelValue, true) || (props.multiple === true && getModelValueArray().length > 1)) {
    // 未选中时：向上从最后一个开始，向下从第一个开始
    nextIdx = isPlus ? 0 : values.length - 1
  } else {
    let nowIdx = values.findIndex((value) => {
      if (props.multiple === true) {
        return value === getModelValueArray()[0]
      } else {
        return value === props.modelValue
      }
    })
    nextIdx = nowIdx + (isPlus ? 1 : -1)
    if (nextIdx === values.length) {
      nextIdx = 0
    }
    if (nextIdx < 0) {
      nextIdx = values.length - 1
    }
  }
  const getValue = values[nextIdx]
  if (props.multiple === true) {
    selectRef.value?.$emit?.('change', [getValue])
  } else {
    selectRef.value?.$emit?.('change', getValue)
  }
}

// 处理多选的返回情况
function changeMulty(value: any[]) {
  const labels: unknown[] = []
  const indices: number[] = []
  const options = sOptions.value.filter((option, index) => {
    if (value.includes(handleDifValue(option))) {
      labels.push(isSimple.value ? option : handleLabel(option, index))
      indices.push(index)
      return true
    } else {
      return false
    }
  })
  emitChangeSelect(value, labels, options, indices)
}
// 选项已选中时 Element Plus 不会触发 change，显式开启时补发完整事件。
function handleOptionClick(item: SelectOption, index: number) {
  if (!mergedProps.value.emitChangeOnSame || parseDisabled.value) return
  const value = getOptionValue(item)
  if (!sameSelectValue(value, childSelectedValue.value)) return
  hideSelectTooltip()
  handleChange()
  if (Array.isArray(value)) {
    changeMulty(value)
    return
  }
  const option = isSimple.value ? value : item
  const label = isSimple.value ? value : handleLabel(item, index)
  emitChangeSelect(value, label, option, index)
}
const sameSelectValue = (left: unknown, right: unknown): boolean => {
  if (Array.isArray(left) && Array.isArray(right)) {
    return left.length === right.length && left.every((item, index) => Object.is(item, right[index]))
  }
  return Object.is(left, right)
}
// changeSelect 额外返回当前值对应的 label、option 和 index。
function changeHandler(value: any) {
  hideSelectTooltip()
  handleChange()
  // 如果val是数组, 证明是多选
  if (Array.isArray(value)) {
    changeMulty(value)
    return
  }
  if (isEmpty(value, true)) {
    emitChangeSelect(value, undefined, undefined, undefined)
    return
  }
  const index = sOptions.value.findIndex((option) => {
    if (isSimple.value) {
      return option === value
    } else {
      return getOptionProp(option, props.value) === value
    }
  })
  const option = index >= 0 ? sOptions.value[index] : undefined
  const label = option === undefined ? undefined : isSimple.value ? option : handleLabel(option, index)
  emitChangeSelect(value, label, option, index >= 0 ? index : undefined)
}
function emitChangeSelect(
  value: unknown,
  label: unknown,
  option: SSelectChangeContext['option'],
  index: SSelectChangeContext['index'],
) {
  emits('changeSelect', { value, label, option, index })
  emits('update:modelValue', value)
  emits('change', value)
}

defineExpose({
  validate,
  clearValidate,
})
</script>

<style lang="scss" scoped>
@use '../../../styles/mixins/field' as field;

.s-select {
  --s-select-min-height: var(--el-component-size, 32px);
  --s-select-title-font-size: 14px;
  --s-select-quick-icon-size: 14px;
  --s-select-quick-width: 24px;
  --s-select-loading-color: var(--s-sybz-primary);
  display: inline-flex;
  flex-direction: column;
  width: 316px;
  min-height: var(--s-select-min-height);
  align-items: stretch;
  vertical-align: bottom;

  // 移动端默认占满一行，显式传入的 width / w 仍以内联样式为准。
  &.s-is-mobile {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  .s-select__row {
    display: flex;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    min-height: var(--s-select-min-height);
    height: var(--s-select-control-height, 100%);
  }

  @include field.s-field-required;

  &.is-required.is-multiple::before {
    top: 8px;
    transform: none;
  }

  &.is-error:not(.s-select--top-title) {
    :deep(.el-select__wrapper),
    :deep(.el-select__wrapper:hover),
    :deep(.el-select__wrapper.is-focused),
    :deep(.el-select__wrapper.is-focus) {
      box-shadow: 0 0 0 1px var(--el-color-danger) inset;
    }
  }

  &.s-select--chenghua {
    --s-select-loading-color: var(--s-ch-primary);
  }

  &.s-select--shijingshan {
    --s-select-loading-color: var(--s-sjs-primary);
  }

  .s-select__fraction {
    display: inline-flex;
    min-width: 16px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1;
    font-size: 12px;
    position: absolute;
    left: 1px;
  }

  .s-select__fraction-text {
    display: block;
    line-height: 1;
    font-size: 12px;
    color: var(--el-disabled-text-color);
  }

  .s-select__fraction-line {
    width: 100%;
    height: 1px;
    margin: 1px 0;
    background: currentColor;
    opacity: 0.6;
  }

  .s-select__tooltip-trigger {
    position: relative;
    display: flex;
    flex: 1;
    height: 100%;
    min-width: 0;
  }

  .s-select__tip {
    display: inline-flex;
    flex: none;
    margin-left: 8px;
  }

  .s-select__quick {
    display: inline-flex;
    flex: 0 1 auto;
    min-width: 0;
    max-width: 60%;
  }

  .s-select__quick.is-left {
    margin-right: 8px;
  }

  .s-select__quick.is-right {
    margin-left: 8px;
  }

  .s-select__quick.is-top,
  .s-select__quick.is-bottom {
    display: flex;
    width: 100%;
    max-width: 100%;
  }

  .s-select__quick.is-top {
    margin-bottom: 8px;
  }

  .s-select__quick.is-bottom {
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

    &.is-required .s-select__row {
      position: relative;
      box-sizing: border-box;
      padding-left: 10px;

      &::before {
        @include field.s-field-star;
      }
    }
  }
  .s-select__loading {
    position: absolute;
    top: 50%;
    right: 12px;
    z-index: 1;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--s-select-loading-color);
    animation: s-select-loading-spin 1s linear infinite;
  }

  &.is-loading :deep(.el-select__suffix) {
    // 下拉箭头带有 0.3s transition，只改 visibility 会延迟隐藏，loading 图标会与箭头短暂重叠。
    visibility: hidden;
  }

  &.is-loading :deep(.el-select__caret) {
    transition: none;
  }
  :deep(.el-select) {
    flex: 1;
    height: 100%;
    min-height: inherit;
  }

  :deep(.el-select__wrapper) {
    height: 100%;
    min-height: var(--s-select-min-height);
    padding-top: 0;
    padding-bottom: 0;
  }

  &.s-select--top-title {
    --s-top-title-radius: var(--el-border-radius-base);

    &.is-disabled {
      --s-top-title-border-color: var(--el-disabled-border-color);

      :deep(.el-select__wrapper) {
        box-shadow: none;
      }
    }

    &.s-select--empty-highlighted {
      --s-top-title-border-color: var(--el-color-danger);
    }

    &:hover {
      --s-top-title-border-color: var(--el-border-color-hover);
    }

    &:focus-within {
      --s-top-title-border-color: var(--el-color-primary);
    }

    :deep(.el-select__wrapper) {
      box-shadow: none;
    }
  }

  :deep(.el-select__selection),
  :deep(.el-select__selected-item) {
    min-height: 0;
  }

  :deep(.el-select__suffix) {
    height: 100%;
    align-items: center;
  }

  :deep(.s-comp-title) {
    min-height: var(--s-select-min-height) !important;
    font-size: var(--s-select-title-font-size) !important;
    line-height: 1 !important;
  }

  :deep(.el-input__inner) {
    border-radius: 0px 2px 2px 0 !important;
  }

  .s-select__empty {
    :deep(.el-select__wrapper) {
      box-shadow: 0 0 0 1px var(--red) inset;
    }
  }

  &.is-multiple:not(.has-custom-height) {
    height: auto;

    .s-select__tooltip-trigger,
    :deep(.el-select) {
      height: auto;
    }

    :deep(.el-select__wrapper) {
      padding-top: 2px;
      padding-bottom: 2px;
    }

    :deep(.s-comp-title) {
      height: auto !important;
      align-self: stretch;
    }
  }

  // 放在 top-title hover 规则之后，错误态才能覆盖悬停色。
  &.is-error.s-select--top-title {
    --s-top-title-border-color: var(--el-color-danger);
  }
}

// 在 s-form 中由 el-form-item 标记错误态，默认主题也保持上边框标题一致。
:global(.el-form-item.is-error .s-select.s-select--top-title) {
  --s-top-title-border-color: var(--el-color-danger);

  .el-select__wrapper,
  .el-select__wrapper:hover,
  .el-select__wrapper.is-focused,
  .el-select__wrapper.is-hovering:not(.is-focused),
  .el-select__wrapper.is-focus {
    box-shadow: none;
  }
}

@keyframes s-select-loading-spin {
  to {
    transform: translateY(-50%) rotate(360deg);
  }
}

.s-select__fraction-text--absolute {
  position: absolute;
  left: 1px;
}

.s-select__bulk-actions {
  display: flex;
  align-items: center;
  min-height: 40px;
  padding-right: 16px;
  background: var(--el-bg-color-overlay);
  cursor: pointer;
}

:global(.s-select__multiple-checkbox .el-select-dropdown__header) {
  padding: 0;
}

.s-select__custom-header {
  padding: 10px;
}

.s-select__divider {
  width: 100%;
  height: 1px;
  flex: 0 0 1px;
  background: var(--line);
}
.has-title {
  :deep(.el-select__wrapper) {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
}
.has-quick {
  :deep(.el-select__wrapper) {
    border-top-right-radius: 0;
    gap: 0;
    border-bottom-right-radius: 0;
  }
}

.s-select.is-disabled,
.s-select.is-loading {
  .s-select__select-box {
    cursor: not-allowed;
    color: var(--el-disabled-text-color);
    background: var(--el-disabled-bg-color);
    border-color: var(--el-disabled-border-color);
  }

  .s-select__select-box__inner > .s-icon,
  .s-select__select-box__inner > .s-icon:hover {
    color: var(--el-disabled-text-color);
    background: transparent;
  }

  .s-select__divider {
    background: var(--el-disabled-border-color);
  }
}

.s-select__multiple-checkbox.is-multiple .el-select-dropdown__item {
  &.selected::after {
    left: 21px;
    z-index: 10;
    width: 16px;
    height: 16px;
    border: 1px solid var(--primary);
    border-radius: 2px;
    color: var(--el-color-white);
    top: 50%;
    transform: translateY(-50%);
    line-height: 16px;
    text-align: center;
  }
  .el-checkbox__inner {
    width: 16px;
    height: 16px;
  }
  &.selected .el-checkbox__label {
    color: var(--primary);
  }
  &.hover {
    background-color: var(--el-color-primary-light-9);
    border-radius: 1px;
  }
  &.is-disabled {
    &.selected::after {
      background: var(--el-disabled-text-color);
      border: 1px solid var(--el-disabled-text-color);
    }
    .el-checkbox,
    .el-checkbox__label,
    .el-checkbox__inner {
      color: var(--el-disabled-text-color);
      border-color: var(--el-disabled-text-color) !important;
    }
  }
}
:deep(.el-input__wrapper) {
  background: var(--primary);
  & .el-input__inner {
    color: var(--el-color-white) !important;
  }
}
.s-select__all-select {
  display: inline-flex;
  align-items: center;
  margin-right: 0;
  padding-left: 20px;
  &:hover {
    background-color: var(--el-fill-color-light);
  }
}
.s-select__all-select:hover + .el-select-dropdown__item {
  background-color: unset;
}
.reverse-select {
  margin-left: auto;
  font-size: 12px;
  color: var(--s-sybz-gray-500);

  &:hover {
    color: var(--s-sybz-blue-500);
  }
}
.s-select__select-box {
  user-select: none;
  background: var(--el-fill-color-light);
  vertical-align: middle;
  position: relative;
  border: 1px solid var(--el-border-color);
  border-left: none;
  white-space: nowrap;
  width: var(--s-select-quick-width);
  flex: 0 0 var(--s-select-quick-width);
  min-height: var(--s-select-min-height);
  align-self: stretch;
  box-sizing: border-box;
  overflow: hidden;
  cursor: pointer;
  border-radius: 0px 2px 2px 0px;
  align-items: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-info);
  .s-select__select-box__inner {
    display: flex;
    align-self: stretch;
    min-height: 0;
    width: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: stretch;
    overflow: hidden;

    > .s-icon {
      width: 100%;
      flex: 1 1 0;
      min-height: 0;
      border-radius: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: var(--s-select-quick-icon-size) !important;
    }

    > .s-icon:hover {
      color: var(--blue);
      background: var(--el-color-primary-light-9);
    }
    .s-icon + .s-icon {
      margin-left: 0;
    }
  }
}

.s-select--small {
  --s-select-min-height: var(--el-component-size-small, 24px);
  --s-select-quick-width: 20px;
}

.s-select--large {
  --s-select-min-height: var(--el-component-size-large, 40px);
  --s-select-quick-width: 28px;
}

:global(.s-select__multiple-checkbox.s-is-mobile) {
  max-width: calc(100vw - 16px);
}
</style>
