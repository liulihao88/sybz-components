<script setup lang="ts">
import type { SFieldTipProps, SFormRule, SybzComponentTheme } from '../../../types/component-props'
import { computed, ref, useAttrs } from 'vue'
import { processWidth } from '@sybz-components/utils'
import SCompTitle from '@/components/compTitle'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import useFieldValidate from '@/hooks/useFieldValidate'
import { useStyleProps } from '@/hooks/useStyleProps'
import TopTitleOutline from '../../common/TopTitleOutline.vue'
import FieldValidator from '../../common/FieldValidator.vue'
import FieldTip from '../../common/FieldTip.vue'

defineOptions({
  name: 'SDatePicker',
  inheritAttrs: false,
})
const attrs = useAttrs()
const datePickerRef = ref()
interface DatePickerProps extends SFieldTipProps {
  title?: string
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  /** 嵌在日期选择框上边框的标题，与左侧标题 title 区分 */
  topTitle?: string
  /** 组件宽度，默认 300px；移动端未指定时默认 100% */
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  futureOnly?: boolean
  compTitleStyle?: Record<string, any>
  theme?: SybzComponentTheme
  size?: '' | 'large' | 'default' | 'small'
  /** 校验规则，写法同 s-form / el-form-item 的 rules；required: true 时显示红色星号 */
  rules?: SFormRule | SFormRule[]
  /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
  errorMode?: 'inline' | 'toast'
}

const props = withDefaults(defineProps<DatePickerProps>(), {
  title: '',
  required: false,
  topTitle: '',
  height: '',
  futureOnly: false,
  compTitleStyle: undefined,
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  theme: 'default',
  size: '',
  rules: () => [],
  errorMode: 'inline',
})
const mergedProps = useGlobalComponentConfig('datePicker', props)
const { isMobile } = useMobile()
const { style } = useStyleProps()
const fieldValue = computed(() => attrs.modelValue ?? attrs['model-value'])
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

const pickerType = computed(() => String(attrs.type || 'date'))
const isRangeType = computed(() => ['daterange', 'datetimerange', 'monthrange', 'yearrange'].includes(pickerType.value))

const startOfDay = (date = new Date()) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
const endOfDay = (date = new Date()) => new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999)
const getDayRange = (date = new Date()) => [startOfDay(date), endOfDay(date)]
const addDays = (date: Date, amount: number) => {
  const result = new Date(date)
  result.setDate(result.getDate() + amount)
  return result
}
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
const addMonths = (date: Date, amount: number) => {
  const targetMonth = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  const day = Math.min(date.getDate(), getDaysInMonth(targetMonth.getFullYear(), targetMonth.getMonth()))

  return new Date(
    targetMonth.getFullYear(),
    targetMonth.getMonth(),
    day,
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds(),
  )
}
const addYears = (date: Date, amount: number) => {
  const year = date.getFullYear() + amount
  const month = date.getMonth()
  const day = Math.min(date.getDate(), getDaysInMonth(year, month))

  return new Date(year, month, day)
}
const startOfWeek = (date = new Date()) => {
  const day = date.getDay() || 7
  return addDays(startOfDay(date), 1 - day)
}
const endOfWeek = (date = new Date()) => endOfDay(addDays(startOfWeek(date), 6))
const getWeekRange = (date = new Date()) => [startOfWeek(date), endOfWeek(date)]
const startOfMonth = (date = new Date()) => new Date(date.getFullYear(), date.getMonth(), 1)
const endOfMonth = (date = new Date()) => new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999)
const getMonthRange = (date = new Date()) => [startOfMonth(date), endOfMonth(date)]
const startOfQuarter = (date = new Date()) => new Date(date.getFullYear(), Math.floor(date.getMonth() / 3) * 3, 1)
const endOfQuarter = (date = new Date()) => {
  const quarterStartMonth = Math.floor(date.getMonth() / 3) * 3
  return new Date(date.getFullYear(), quarterStartMonth + 3, 0, 23, 59, 59, 999)
}
const getQuarterRange = (date = new Date()) => [startOfQuarter(date), endOfQuarter(date)]
const startOfYear = (date = new Date()) => new Date(date.getFullYear(), 0, 1)
const endOfYear = (date = new Date()) => new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999)
const getYearRange = (date = new Date()) => [startOfYear(date), endOfYear(date)]
const rangeToToday = (startDate: Date) => [startDate, endOfDay()]
const rangeToCurrentMonth = (startDate: Date) => [startDate, endOfMonth()]
const recentDays = (amount: number) => {
  const today = new Date()
  return [startOfDay(addDays(today, 1 - amount)), endOfDay(today)]
}
const recentMonths = (amount: number) => {
  const currentMonth = startOfMonth()
  return [startOfMonth(addMonths(currentMonth, 1 - amount)), endOfMonth(currentMonth)]
}
const recentYears = (amount: number) => {
  const currentYear = startOfYear()
  return [startOfYear(addYears(currentYear, 1 - amount)), endOfYear(currentYear)]
}
const recentCalendarYears = (amount: number) => {
  const today = new Date()
  return [startOfDay(addYears(today, -amount)), endOfDay(today)]
}

const defaultDateRangeShortcuts = [
  {
    text: '今天',
    value: () => getDayRange(),
  },
  {
    text: '昨天',
    value: () => getDayRange(addDays(new Date(), -1)),
  },
  {
    text: '最近7天',
    value: () => recentDays(7),
  },
  {
    text: '最近30天',
    value: () => recentDays(30),
  },
  {
    text: '最近90天',
    value: () => recentDays(90),
  },
  {
    text: '最近1年',
    value: () => recentCalendarYears(1),
  },
  {
    text: '本周至今',
    value: () => rangeToToday(startOfWeek()),
  },
  {
    text: '本月至今',
    value: () => rangeToToday(startOfMonth()),
  },
  {
    text: '本季度至今',
    value: () => rangeToToday(startOfQuarter()),
  },
  {
    text: '今年至今',
    value: () => rangeToToday(startOfYear()),
  },
  {
    text: '上周',
    value: () => getWeekRange(addDays(new Date(), -7)),
  },
  {
    text: '上月',
    value: () => getMonthRange(addMonths(startOfMonth(), -1)),
  },
  {
    text: '上季度',
    value: () => getQuarterRange(addMonths(startOfQuarter(), -3)),
  },
  {
    text: '去年',
    value: () => getYearRange(addYears(startOfYear(), -1)),
  },
]

const defaultMonthRangeShortcuts = [
  {
    text: '本月',
    value: () => getMonthRange(),
  },
  {
    text: '上月',
    value: () => getMonthRange(addMonths(startOfMonth(), -1)),
  },
  {
    text: '最近3个月',
    value: () => recentMonths(3),
  },
  {
    text: '最近6个月',
    value: () => recentMonths(6),
  },
  {
    text: '最近12个月',
    value: () => recentMonths(12),
  },
  {
    text: '今年至今',
    value: () => rangeToCurrentMonth(startOfYear()),
  },
  {
    text: '去年',
    value: () => getYearRange(addYears(startOfYear(), -1)),
  },
]

const defaultYearRangeShortcuts = [
  {
    text: '今年',
    value: () => getYearRange(),
  },
  {
    text: '去年',
    value: () => getYearRange(addYears(startOfYear(), -1)),
  },
  {
    text: '最近3年',
    value: () => recentYears(3),
  },
  {
    text: '最近5年',
    value: () => recentYears(5),
  },
  {
    text: '最近10年',
    value: () => recentYears(10),
  },
]

const defaultRangeShortcuts = computed(() => {
  if (pickerType.value === 'monthrange') {
    return defaultMonthRangeShortcuts
  }

  if (pickerType.value === 'yearrange') {
    return defaultYearRangeShortcuts
  }

  return defaultDateRangeShortcuts
})

const defaultSingleShortcuts = [
  {
    text: '今天',
    value: () => new Date(),
  },
  {
    text: '昨天',
    value: () => addDays(new Date(), -1),
  },
  {
    text: '7天前',
    value: () => addDays(new Date(), -7),
  },
  {
    text: '30天前',
    value: () => addDays(new Date(), -30),
  },
]

const futureSingleShortcuts = [
  {
    text: '明天',
    value: () => addDays(new Date(), 1),
  },
  {
    text: '后天',
    value: () => addDays(new Date(), 2),
  },
  {
    text: '一周后',
    value: () => addDays(new Date(), 7),
  },
  {
    text: '一个月后',
    value: () => addMonths(new Date(), 1),
  },
]

const futureRangeShortcuts = [
  {
    text: '明天',
    value: () => getDayRange(addDays(new Date(), 1)),
  },
  {
    text: '后天',
    value: () => getDayRange(addDays(new Date(), 2)),
  },
  {
    text: '未来一周',
    value: () => [startOfDay(addDays(new Date(), 1)), endOfDay(addDays(new Date(), 7))],
  },
  {
    text: '未来一个月',
    value: () => [startOfDay(addDays(new Date(), 1)), endOfDay(addMonths(new Date(), 1))],
  },
]

const shortcuts = computed(() => {
  if (Array.isArray(attrs.shortcuts)) {
    return attrs.shortcuts
  }

  if (attrs.shortcuts === false) {
    return undefined
  }

  if (mergedProps.value.futureOnly) {
    return isRangeType.value ? futureRangeShortcuts : futureSingleShortcuts
  }

  return isRangeType.value ? defaultRangeShortcuts.value : defaultSingleShortcuts
})

const inheritedDisabledDate = computed(() => {
  const disabledDate = attrs['disabled-date'] ?? attrs.disabledDate
  return typeof disabledDate === 'function' ? (disabledDate as (date: Date) => boolean) : undefined
})
const isBeforeCurrentPeriod = (date: Date) => {
  const now = new Date()

  if (['year', 'years', 'yearrange'].includes(pickerType.value)) {
    return date.getFullYear() < now.getFullYear()
  }

  if (['month', 'months', 'monthrange'].includes(pickerType.value)) {
    return (
      date.getFullYear() < now.getFullYear() ||
      (date.getFullYear() === now.getFullYear() && date.getMonth() < now.getMonth())
    )
  }

  return endOfDay(date).getTime() < now.getTime()
}
const disabledDate = computed<((date: Date) => boolean) | undefined>(() => {
  if (!mergedProps.value.futureOnly) {
    return inheritedDisabledDate.value
  }

  return (date: Date) => isBeforeCurrentPeriod(date) || Boolean(inheritedDisabledDate.value?.(date))
})

const parseDate = (value: unknown) => {
  if (value instanceof Date) return new Date(value)
  if (typeof value === 'number') return new Date(value)
  if (typeof value !== 'string' || !value) return undefined

  const normalizedValue = value.replace(/-/g, '/').replace('T', ' ')
  const date = new Date(normalizedValue)
  return Number.isNaN(date.getTime()) ? undefined : date
}
const getSelectedDate = (role = '') => {
  const modelValue = attrs.modelValue
  const value = Array.isArray(modelValue) ? modelValue[role === 'end' ? 1 : 0] : modelValue
  const defaultValue = attrs['default-value'] ?? attrs.defaultValue
  const fallbackValue = Array.isArray(defaultValue) ? defaultValue[role === 'end' ? 1 : 0] : defaultValue

  return parseDate(value) ?? parseDate(fallbackValue) ?? new Date()
}
const isSameDay = (date: Date, target: Date) =>
  date.getFullYear() === target.getFullYear() &&
  date.getMonth() === target.getMonth() &&
  date.getDate() === target.getDate()
const mergeDisabledTime = (customValues: unknown, futureValues: number[]) =>
  Array.from(
    new Set([
      ...(Array.isArray(customValues)
        ? customValues.filter((value): value is number => typeof value === 'number')
        : []),
      ...futureValues,
    ]),
  ).sort((a, b) => a - b)
const inheritedDisabledHours = attrs['disabled-hours'] ?? attrs.disabledHours
const inheritedDisabledMinutes = attrs['disabled-minutes'] ?? attrs.disabledMinutes
const inheritedDisabledSeconds = attrs['disabled-seconds'] ?? attrs.disabledSeconds
const disabledHours = (role: string, comparingDate?: unknown) => {
  const customValues =
    typeof inheritedDisabledHours === 'function' ? inheritedDisabledHours(role, comparingDate) : undefined
  if (!mergedProps.value.futureOnly) return customValues

  const now = new Date()
  const selectedDate = getSelectedDate(role)
  const futureValues = isSameDay(selectedDate, now) ? Array.from({ length: now.getHours() }, (_, hour) => hour) : []
  return mergeDisabledTime(customValues, futureValues)
}
const disabledMinutes = (hour: number, role: string, comparingDate?: unknown) => {
  const customValues =
    typeof inheritedDisabledMinutes === 'function' ? inheritedDisabledMinutes(hour, role, comparingDate) : undefined
  if (!mergedProps.value.futureOnly) return customValues

  const now = new Date()
  const selectedDate = getSelectedDate(role)
  const futureValues =
    isSameDay(selectedDate, now) && hour === now.getHours()
      ? Array.from({ length: now.getMinutes() }, (_, minute) => minute)
      : []
  return mergeDisabledTime(customValues, futureValues)
}
const disabledSeconds = (hour: number, minute: number, role: string, comparingDate?: unknown) => {
  const customValues =
    typeof inheritedDisabledSeconds === 'function'
      ? inheritedDisabledSeconds(hour, minute, role, comparingDate)
      : undefined
  if (!mergedProps.value.futureOnly) return customValues

  const now = new Date()
  const selectedDate = getSelectedDate(role)
  const futureValues =
    isSameDay(selectedDate, now) && hour === now.getHours() && minute === now.getMinutes()
      ? Array.from({ length: now.getSeconds() }, (_, second) => second)
      : []
  return mergeDisabledTime(customValues, futureValues)
}

const resolvedWidth = computed(() => mergedProps.value.width || (isMobile.value ? '100%' : '300px'))

const datePickerStyle = computed(() => {
  const style: Record<string, any> = {}

  if (resolvedWidth.value) {
    style.width = processWidth(resolvedWidth.value, true)
  }

  if (mergedProps.value.height) {
    const datePickerHeight = processWidth(mergedProps.value.height, true)
    style.height = datePickerHeight
    style['--s-date-picker-height'] = datePickerHeight
    style['--el-input-height'] = datePickerHeight
  }

  return style
})
const isDisabled = computed(() => {
  const disabled = attrs.disabled !== undefined ? attrs.disabled : mergedProps.value.disabled
  // 裸写 disabled 时属性值为空字符串，同样视为禁用。
  return disabled === '' || Boolean(disabled)
})
const datePickerClass = computed(() => ({
  's-date-picker--chenghua': mergedProps.value.theme === 'chenghua',
  's-date-picker--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-date-picker--sybz': mergedProps.value.theme === 'sybz',
  's-date-picker--top-title': Boolean(mergedProps.value.topTitle),
  'has-title': !!mergedProps.value.title,
  'is-disabled': isDisabled.value,
  's-is-mobile': isMobile.value,
}))
const rootClass = computed<any>(() => [
  datePickerClass.value,
  attrs.class,
  fieldClass.value,
  { 'is-required': mergedProps.value.required },
])
const rootStyle = computed<any>(() => [datePickerStyle.value, attrs.style])
const compTitleProps = computed(() => {
  const titleProps: Record<string, any> = {
    title: mergedProps.value.title,
    size: mergedProps.value.size,
    theme: mergedProps.value.theme,
  }

  if (mergedProps.value.compTitleStyle !== undefined) {
    titleProps.compTitleStyle = mergedProps.value.compTitleStyle
  }

  return titleProps
})
const inheritedPopperClass = computed(() => {
  return [attrs['popper-class'], attrs.popperClass].filter((item) => typeof item === 'string' && item.trim()).join(' ')
})
const datePickerPopperClass = computed(() => {
  return [
    's-date-picker__popper',
    inheritedPopperClass.value,
    isMobile.value ? 's-is-mobile' : '',
    mergedProps.value.theme === 'chenghua' ? 's-date-picker__popper--chenghua' : '',
    mergedProps.value.theme === 'shijingshan' ? 's-date-picker__popper--shijingshan' : '',
    mergedProps.value.theme === 'sybz' ? 's-date-picker__popper--sybz' : '',
  ]
    .filter(Boolean)
    .join(' ')
})

const defaultFormat = computed(() => {
  if (['datetime', 'datetimerange'].includes(pickerType.value)) {
    return 'YYYY-MM-DD HH:mm:ss'
  }

  if (pickerType.value === 'year' || pickerType.value === 'years' || pickerType.value === 'yearrange') {
    return 'YYYY'
  }

  if (pickerType.value === 'month' || pickerType.value === 'months' || pickerType.value === 'monthrange') {
    return 'YYYY-MM'
  }

  if (pickerType.value === 'week') {
    return 'YYYY 第 ww 周'
  }

  return 'YYYY-MM-DD'
})

const defaultValueFormat = computed(() => {
  if (['datetime', 'datetimerange'].includes(pickerType.value)) {
    return 'YYYY-MM-DD HH:mm:ss'
  }

  if (pickerType.value === 'year' || pickerType.value === 'years' || pickerType.value === 'yearrange') {
    return 'YYYY'
  }

  if (pickerType.value === 'month' || pickerType.value === 'months' || pickerType.value === 'monthrange') {
    return 'YYYY-MM'
  }

  return 'YYYY-MM-DD'
})

const mergedAttrs = computed(() => {
  const baseAttrs: Record<string, any> = {
    'value-format': defaultValueFormat.value,
    format: defaultFormat.value,
    type: 'date',
    placeholder: '请选择日期',
    'start-placeholder': '开始日期',
    'end-placeholder': '结束日期',
    'range-separator': '-',
    size: mergedProps.value.size || undefined,
    clearable: mergedProps.value.clearable,
    disabled: mergedProps.value.disabled,
  }
  const merged = {
    ...baseAttrs,
    ...Object.entries(attrs).reduce<Record<string, any>>((obj, [key, value]) => {
      if (
        ![
          'compTitleStyle',
          'comp-title-style',
          'class',
          'style',
          'popper-class',
          'popperClass',
          'shortcuts',
          'disabled-date',
          'disabledDate',
          'disabled-hours',
          'disabledHours',
          'disabled-minutes',
          'disabledMinutes',
          'disabled-seconds',
          'disabledSeconds',
          'size',
        ].includes(key)
      ) {
        obj[key] = value
      }
      return obj
    }, {}),
  }

  if (shortcuts.value) {
    merged.shortcuts = shortcuts.value
  }

  if (disabledDate.value) {
    merged['disabled-date'] = disabledDate.value
  }

  if (mergedProps.value.futureOnly || typeof inheritedDisabledHours === 'function') {
    merged['disabled-hours'] = disabledHours
  }

  if (mergedProps.value.futureOnly || typeof inheritedDisabledMinutes === 'function') {
    merged['disabled-minutes'] = disabledMinutes
  }

  if (mergedProps.value.futureOnly || typeof inheritedDisabledSeconds === 'function') {
    merged['disabled-seconds'] = disabledSeconds
  }

  if (datePickerPopperClass.value) {
    merged['popper-class'] = datePickerPopperClass.value
  }

  if (mergedProps.value.topTitle && !merged['aria-label']) {
    merged['aria-label'] = mergedProps.value.topTitle
  }

  return merged
})

defineExpose({
  validate,
  clearValidate,
  focus: () => datePickerRef.value?.focus(),
  blur: () => datePickerRef.value?.blur(),
  handleOpen: () => datePickerRef.value?.handleOpen(),
  handleClose: () => datePickerRef.value?.handleClose(),
})
</script>

<template>
  <span class="s-date-picker" :class="rootClass" :style="[rootStyle, style]">
    <s-comp-title v-bind="compTitleProps"></s-comp-title>
    <div class="s-date-picker__main">
      <TopTitleOutline
        v-if="mergedProps.topTitle"
        :title="mergedProps.topTitle"
        :square-left="Boolean(mergedProps.title)"
      />
      <el-date-picker
        ref="datePickerRef"
        v-bind="mergedAttrs"
        class="s-date-picker__picker"
        @blur="handleBlur"
        @change="handleChange"
      >
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
          <slot :name="slotName" v-bind="slotProps"></slot>
        </template>
      </el-date-picker>
    </div>
    <span v-if="mergedProps.content" class="s-date-picker__tip">
      <FieldTip
        :content="mergedProps.content"
        :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
        :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
        :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
      />
    </span>
    <FieldValidator
      v-if="standalone && normalizedRules.length"
      ref="fieldValidatorRef"
      :model-value="fieldValue"
      :rules="normalizedRules"
    />
    <Transition name="s-field-error">
      <span v-if="showErrorMessage" class="s-field__error" role="alert">{{ errorMessage }}</span>
    </Transition>
  </span>
</template>

<style scoped lang="scss">
@use '../../../styles/mixins/field' as field;

.s-date-picker {
  display: inline-flex;
  align-items: stretch;
  vertical-align: middle;

  @include field.s-field-required;

  &.is-error:not(.s-date-picker--top-title) {
    :deep(.el-input__wrapper),
    :deep(.el-input__wrapper:hover),
    :deep(.el-input__wrapper.is-focus) {
      box-shadow: 0 0 0 1px var(--el-color-danger) inset;
    }
  }

  .s-date-picker__main {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
  }

  .s-date-picker__tip {
    display: inline-flex;
    flex: none;
    margin-left: 8px;
  }

  :deep(.el-date-editor) {
    flex: 1;
    height: 100%;
    min-height: var(--s-date-picker-height, var(--el-input-height, 32px));
  }

  &.has-title {
    :deep(.el-date-editor),
    :deep(.el-input__wrapper) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
  }

  &.s-date-picker--top-title {
    --s-top-title-radius: var(--el-border-radius-base);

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

    // 边框由 TopTitleOutline 绘制，内层选择框不再重复描边，避免 1px 线穿过标题。
    :deep(.el-date-editor),
    :deep(.el-date-editor:hover),
    :deep(.el-date-editor.is-active),
    :deep(.el-date-editor.is-focus),
    :deep(.el-input__wrapper),
    :deep(.el-input__wrapper:hover),
    :deep(.el-input__wrapper.is-focus) {
      box-shadow: none;
    }
  }

  // 放在 top-title hover 规则之后，错误态才能覆盖悬停色。
  &.is-error.s-date-picker--top-title {
    --s-top-title-border-color: var(--el-color-danger);
  }

  &.s-is-mobile {
    max-width: 100%;
    min-width: 0;
  }
}

:global(.s-date-picker__popper.s-is-mobile) {
  max-width: calc(100vw - 16px);
}

:global(.s-date-picker__popper.s-is-mobile .el-picker-panel) {
  max-width: 100%;
}
</style>
