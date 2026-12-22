<script setup lang="ts">
import { computed, ref, unref, useAttrs, watch } from 'vue'
import RenderComp from './renderComp.vue'
import { validateForm, isEmpty, $toast } from '@sybz-components/utils'
import SIcon from '@/components/icon/src/index.vue'
import STooltip from '@/components/tooltip/src/index.vue'
import STitle from '@/components/title/src/index.vue'
import SafeHtml from '@/components/utils/SafeHtml.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useMobile } from '@/hooks/useMobile'
import { useStyleProps } from '@/hooks/useStyleProps'
import {
  callEventHandler,
  cloneDefaultValue,
  getFormGap,
  getFormItemBasis,
  getValueByPath,
  hasValueByPath,
  setValueByPath,
  toVueEventProp,
} from './utils'
import type { FormInstance } from 'element-plus'
import type {
  SFormContext,
  SFormFieldItem,
  SFormProps,
  SFormRule,
  SFormTitleItem,
  SybzRecord,
} from '@/types/component-props'

type FormModel = SybzRecord
type FormField = SFormFieldItem | SFormTitleItem
type FormFieldList = SFormProps['fieldList']
type FormDynamic<T> = T | ((context: SFormContext) => T)
type FormAttrs = SybzRecord

const internalFieldKeys = new Set([
  'attrs',
  'bind',
  'componentProps',
  'column',
  'copy',
  'comp',
  'default',
  'defaultValue',
  'directives',
  'events',
  'formAttrs',
  'formItemAttrs',
  'formatValue',
  'grow',
  'imgAttrs',
  'isShow',
  'label',
  'labelRender',
  'labelSlotName',
  'modelEvent',
  'modelProp',
  'normalize',
  'onChange',
  'onUpdate',
  'placeholder',
  'prop',
  'render',
  'required',
  'rules',
  'slotName',
  'slots',
  'subLabel',
  'subTitle',
  'title',
  'titleSlotName',
  'tooltip',
  'tooltipAttrs',
  'trim',
  'transform',
  'type',
  'useSlot',
  'value',
  'valueProp',
])

defineOptions({
  name: 'SForm',
  inheritAttrs: false,
})

const attrs = useAttrs()

const props = withDefaults(defineProps<SFormProps>(), {
  theme: 'default',
  showFooter: import.meta.env.DEV ? true : false,
  column: 1,
  align: 'top',
  autoSetDefaultValue: true,
  gap: '16px',
  trim: true,
})
const mergedProps = useGlobalComponentConfig('form', props)
const { isMobile } = useMobile()
const { style } = useStyleProps()

const sFormRef = ref<FormInstance>()
const formModel = computed<FormModel>(() => (unref(mergedProps.value.model as FormModel) || {}) as FormModel)
const formItems = computed<FormField[]>(() => {
  const fieldList = mergedProps.value.fieldList as FormFieldList
  return Array.isArray(fieldList) ? fieldList : Object.values(fieldList || {})
})
const shouldShowFooter = computed(() => mergedProps.value.footer ?? mergedProps.value.showFooter)
const formGap = computed(() => getFormGap(mergedProps.value.gap))
const hasMultipleColumns = computed(
  () =>
    !isMobile.value &&
    (Number(mergedProps.value.column) > 1 || formItems.value.some((item) => Number(item.column) > 1)),
)
const useGap = computed(() => Boolean(formGap.value) && hasMultipleColumns.value)
const visibleItems = computed(() => formItems.value.filter((item, index) => parseIsShow(item, index)))
const hasGrowField = computed(() => {
  const lastItem = visibleItems.value.at(-1)
  return Boolean(lastItem && !isTitleItem(lastItem) && lastItem.grow)
})
const fixedRowCount = computed(() => {
  let rows = 0
  let used = 0
  for (const item of visibleItems.value.slice(0, -1)) {
    const column = isMobile.value ? 1 : item.column || mergedProps.value.column
    const span = 60 / Number(isTitleItem(item) ? 1 : column)
    if (used + span > 60) {
      rows += 1
      used = 0
    }
    used += span
    if (used === 60) {
      rows += 1
      used = 0
    }
  }
  return rows + (used > 0 ? 1 : 0)
})
const formStyle = computed(() => [
  attrs.style,
  useGap.value ? { '--s-form-gap': formGap.value } : undefined,
  hasGrowField.value ? { '--s-form-fixed-rows': fixedRowCount.value } : undefined,
])
const formAttrs = computed(() => ({
  'label-width': 'auto',
  ...(isMobile.value ? { 'label-position': 'top' } : {}),
  ...attrs,
}))
const formClass = computed(() => ({
  's-form--gap': useGap.value,
  's-form--grow': hasGrowField.value,
  's-form--chenghua': mergedProps.value.theme === 'chenghua',
  's-form--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-form--sybz': mergedProps.value.theme === 'sybz',
  's-is-mobile': isMobile.value,
}))
const formAlign = computed(() => mergedProps.value.align)

const getFieldProp = (item: FormField) => item.prop || (typeof item.value === 'string' ? item.value : undefined)

const getFieldValue = (item: FormField) => {
  const prop = getFieldProp(item)
  return prop ? getValueByPath(formModel.value, prop) : undefined
}

const setFieldValue = (item: FormField, value: unknown) => {
  const prop = getFieldProp(item)

  if (!prop) {
    return
  }

  setValueByPath(formModel.value, prop, value)
}

const getValue = (prop: string) => getValueByPath(formModel.value, prop)

const setValue = (prop: string, value: unknown) => {
  setValueByPath(formModel.value, prop, value)
}

const getRenderProps = (item: FormField, index: number): SFormContext => {
  const prop = getFieldProp(item)

  return {
    option: item,
    model: formModel.value,
    value: getFieldValue(item),
    prop,
    index,
    formRef: sFormRef.value,
    getValue,
    setValue,
    setFieldValue: (value: unknown) => setFieldValue(item, value),
  }
}

const resolveDynamic = <T,>(source: FormDynamic<T> | undefined, item: FormField, index: number, fallback: T): T => {
  if (typeof source === 'function') {
    return (source as (context: SFormContext) => T)(getRenderProps(item, index))
  }

  return source === undefined ? fallback : source
}

const resolveRecord = (source: FormDynamic<FormAttrs> | undefined, item: FormField, index: number) => {
  const result = resolveDynamic<FormAttrs>(source, item, index, {})
  return result || {}
}

const getFieldTooltip = (item: FormField, index: number) =>
  resolveDynamic<string | undefined>(item.tooltip, item, index, undefined)
const getFieldSubLabel = (item: FormField, index: number) =>
  resolveDynamic<string | undefined>(item.subLabel, item, index, undefined)
const getFieldTooltipAttrs = (item: FormField, index: number) => resolveRecord(item.tooltipAttrs, item, index)
const getFieldTooltipCopy = (item: FormField, tooltip: string) => {
  const copy = item.copy
  return copy === true ? tooltip : typeof copy === 'string' ? copy : undefined
}

const getPlaceholderPrefix = (item: FormField) => {
  const comp = String(item.comp || 's-input').toLowerCase()
  const inputType = String(item.type || '').toLowerCase()

  if (
    comp.includes('select') ||
    comp.includes('date') ||
    comp.includes('time') ||
    comp.includes('cascader') ||
    inputType.includes('select')
  ) {
    return '请选择'
  }

  if (
    comp.includes('input') ||
    comp.includes('textarea') ||
    comp.includes('autocomplete') ||
    inputType.includes('input') ||
    inputType.includes('password')
  ) {
    return '请输入'
  }

  return ''
}

const getPlaceholder = (item: FormField) => {
  if (item.placeholder) {
    return item.placeholder
  }

  const prefix = getPlaceholderPrefix(item)
  return prefix && item.label ? `${prefix}${item.label}` : ''
}

const getRequiredMessage = (item: FormField) => {
  if (typeof item.required === 'string') {
    return item.required
  }

  const prefix = getPlaceholderPrefix(item) || '请输入'
  return item.label ? `${prefix}${item.label}` : prefix
}

const getFormItemAttrs = (item: FormField, index: number) => {
  return {
    ...resolveRecord(item.formAttrs, item, index),
    ...resolveRecord(item.formItemAttrs, item, index),
  }
}

const mergeRules = (item: FormField, index: number) => {
  const formItemAttrs = getFormItemAttrs(item, index)
  const rulesSource = item.rules ?? formItemAttrs.rules
  const resolvedRules = resolveDynamic<SFormRule | SFormRule[] | undefined>(rulesSource, item, index, undefined)
  const rules = (Array.isArray(resolvedRules) ? resolvedRules : resolvedRules ? [resolvedRules] : []).filter(Boolean)

  if (item.required && !rules.some((rule) => rule.required)) {
    rules.unshift({
      required: true,
      message: getRequiredMessage(item),
    })
  }

  if (isEmpty(rules)) {
    return undefined
  }

  return rules.map((rule) => {
    const mergeObj = {
      trigger: ['blur', 'change'],
      ...rule,
    }

    if (!mergeObj.validator && !mergeObj.message) {
      mergeObj.message = getRequiredMessage(item)
    }

    return mergeObj
  })
}

const getChildStyle = (item: FormField) => {
  const column = isMobile.value ? 1 : item.column || mergedProps.value.column

  if (hasGrowField.value) {
    return {
      gridColumn: `span ${60 / Number(column)}`,
      ...(Number(column) > 1 && useGap.value ? { paddingInline: 'calc(var(--s-form-gap) / 2)' } : {}),
    }
  }

  return {
    flex: `0 1 ${getFormItemBasis(column, useGap.value ? mergedProps.value.gap : undefined)}`,
  }
}

const getFormItemBind = (item: FormField, index: number) => {
  const formItemAttrs = getFormItemAttrs(item, index)

  return {
    ...formItemAttrs,
    prop: getFieldProp(item),
    label: item.label,
    rules: mergeRules(item, index),
    class: [
      formItemAttrs.class,
      hasGrowField.value && item === visibleItems.value.at(-1) ? 's-form__grow-item' : undefined,
    ],
    style: [getChildStyle(item), formItemAttrs.style],
  }
}

const parseIsShow = (item: FormField, index: number) => {
  return resolveDynamic<boolean>(item.isShow, item, index, true)
}

const isTitleItem = (item: FormField) => item.type === 'title'

const getTitleSlotName = (item: FormField) => item.titleSlotName || item.slotName || getFieldProp(item)

const getFieldSlotName = (item: FormField) => item.slotName || getFieldProp(item)

const getLabelSlotName = (item: FormField) => item.labelSlotName || `${getFieldProp(item)}-label`

const getTitleAttrs = (item: FormField, index: number): FormAttrs => {
  return {
    title: item.title || item.label || '',
    subTitle: item.subTitle || '',
    theme: mergedProps.value.theme,
    type: 'form',
    ...resolveRecord(item.attrs, item, index),
  }
}

const getDirectFieldAttrs = (item: FormField) => {
  const result: FormAttrs = {}

  Object.keys(item).forEach((key) => {
    if (internalFieldKeys.has(key)) {
      return
    }

    const value = item[key]
    if (value !== undefined) {
      result[key] = value
    }
  })

  if (item.type && item.type !== 'title') {
    result.type = item.type
  }

  return result
}

const getDisplayValue = (item: FormField, index: number) => {
  const value = getFieldValue(item)

  if (typeof item.formatValue === 'function') {
    return item.formatValue(value, getRenderProps(item, index))
  }

  return value
}

const getComponentAttrs = (item: FormField, index: number) => {
  const componentDefaults = mergedProps.value.componentDefaults || {}
  const componentName = typeof item.comp === 'string' ? item.comp.toLowerCase() : item.comp ? '' : 's-input'
  const attrs: FormAttrs = {
    ...(componentName.startsWith('s-') ? { theme: mergedProps.value.theme } : {}),
    clearable: true,
    filterable: true,
    width: '100%',
    placeholder: getPlaceholder(item),
    ...(hasGrowField.value && item === visibleItems.value.at(-1) && componentName === 's-input'
      ? { height: '100%' }
      : {}),
    ...componentDefaults,
    ...getDirectFieldAttrs(item),
    ...resolveRecord(item.componentProps, item, index),
    ...resolveRecord(item.bind, item, index),
    ...resolveRecord(item.attrs, item, index),
  }

  const disabled = resolveDynamic<boolean | undefined>(item.disabled, item, index, undefined)

  if (disabled !== undefined) {
    attrs.disabled = disabled
  }

  const prop = getFieldProp(item)

  if (prop) {
    const modelProp = item.modelProp || item.valueProp || 'modelValue'
    const modelEvent = item.modelEvent || `update:${modelProp}`
    const modelHandlerName = toVueEventProp(modelEvent)
    const originalModelHandler = attrs[modelHandlerName]

    attrs[modelProp] = getDisplayValue(item, index)
    attrs[modelHandlerName] = (...args: unknown[]) => {
      const rawValue = args[0]
      const context = getRenderProps(item, index)
      const nextValue =
        typeof item.normalize === 'function'
          ? item.normalize(rawValue, context)
          : typeof item.transform === 'function'
            ? item.transform(rawValue, context)
            : rawValue

      setFieldValue(item, nextValue)
      callEventHandler(originalModelHandler, args)
    }
  }

  const schemaEvents = {
    ...resolveRecord(item.events, item, index),
  }

  if (item.onChange) {
    schemaEvents.change = item.onChange
  }

  if (item.onUpdate) {
    schemaEvents[item.modelEvent || `update:${item.modelProp || item.valueProp || 'modelValue'}`] = item.onUpdate
  }

  Object.entries(schemaEvents).forEach(([eventName, handler]) => {
    const handlerName = toVueEventProp(eventName)
    const originalHandler = attrs[handlerName]

    attrs[handlerName] = (...args: unknown[]) => {
      callEventHandler(originalHandler, args)

      if (typeof handler === 'function') {
        handler(args[0], getRenderProps(item, index), ...args.slice(1))
      }
    }
  })

  return attrs
}

const getDefaultValue = (item: FormField) => {
  if ('defaultValue' in item) {
    return item.defaultValue
  }

  return item.default
}

const applyDefaultValues = () => {
  if (!mergedProps.value.autoSetDefaultValue) {
    return
  }

  formItems.value.forEach((item) => {
    const prop = getFieldProp(item)
    const defaultValue = getDefaultValue(item)

    if (
      !prop ||
      defaultValue === undefined ||
      (hasValueByPath(formModel.value, prop) && getValueByPath(formModel.value, prop) !== undefined)
    ) {
      return
    }

    setValueByPath(formModel.value, prop, cloneDefaultValue(defaultValue))
  })
}

const shouldTrimField = (item: FormField) => item.trim ?? mergedProps.value.trim

const trimFieldsBeforeValidate = () => {
  formItems.value.forEach((item) => {
    const prop = getFieldProp(item)

    if (!prop || !shouldTrimField(item)) {
      return
    }

    const value = getFieldValue(item)

    if (typeof value === 'string') {
      setFieldValue(item, value.trim())
    }
  })
}

async function validate(isResetFieldsOrParams: boolean | SybzRecord = false, otherParams: SybzRecord = {}) {
  const isResetFields = typeof isResetFieldsOrParams === 'boolean' ? isResetFieldsOrParams : false
  const params = typeof isResetFieldsOrParams === 'boolean' ? otherParams : isResetFieldsOrParams

  trimFieldsBeforeValidate()
  await validateForm(sFormRef.value, params)

  if (isResetFields) {
    resetFields()
  }

  return formModel.value
}

const validateField: FormInstance['validateField'] = (...args) => sFormRef.value?.validateField(...args)

const submit = () => validate()

function resetFields() {
  sFormRef.value?.resetFields()
}

function clearValidate(props?: string | string[]) {
  sFormRef.value?.clearValidate(props)
}

function scrollToField(prop: string) {
  sFormRef.value?.scrollToField(prop)
}

function getModel() {
  return formModel.value
}

function getFields() {
  return formItems.value
}

function getField(prop: string) {
  return formItems.value.find((item) => getFieldProp(item) === prop)
}

function getVisibleFields() {
  return formItems.value.filter((item, index) => parseIsShow(item, index))
}

const showFormValue = () => {
  $toast({
    dangerouslyUseHTMLString: true,
    message: `<pre style="max-height: 90vh; overflow-y: auto; overflow-x: hidden">${JSON.stringify(formModel.value, null, 2)}</pre>`,
    type: 'success',
    duration: 0,
    showClose: true,
  })
}
const showFieldListValue = () => {
  $toast({
    dangerouslyUseHTMLString: true,
    message: `<pre style="max-height: 90vh; overflow-y: auto; overflow-x: hidden">${JSON.stringify(formItems.value, null, 2)}</pre>`,
    type: 'success',
    duration: 0,
    showClose: true,
  })
}

watch(
  () => mergedProps.value.model,
  () => applyDefaultValues(),
  {
    immediate: true,
  },
)

watch(
  () => mergedProps.value.fieldList,
  () => applyDefaultValues(),
  {
    deep: true,
    immediate: true,
  },
)

defineExpose({
  clearValidate,
  formRef: sFormRef,
  getField,
  getFields,
  getModel,
  getValue,
  getVisibleFields,
  resetFields,
  scrollToField,
  setValue,
  submit,
  validate,
  validateField,
  sFormRef,
})
</script>

<template>
  <!-- 受控表单：默认阻止原生 submit 跳转，$attrs 中的 @submit 监听仍会触发 -->
  <el-form
    ref="sFormRef"
    :model="formModel"
    v-bind="formAttrs"
    class="s-form"
    :class="formClass"
    :style="[formStyle, style]"
    @submit.prevent
  >
    <template v-for="(v, i) in formItems" :key="getFieldProp(v) || i">
      <div v-if="parseIsShow(v, i) && isTitleItem(v)" class="s-form__title-item">
        <template v-if="v.useSlot && getTitleSlotName(v)">
          <slot :name="getTitleSlotName(v)" v-bind="getRenderProps(v, i)"></slot>
        </template>
        <template v-else-if="v.render">
          <render-comp :render="v.render" :context="getRenderProps(v, i)" />
        </template>
        <template v-else>
          <s-title v-bind="getTitleAttrs(v, i)">
            <template v-if="v.labelRender" #title>
              <render-comp :render="v.labelRender" :context="getRenderProps(v, i)" />
            </template>
          </s-title>
        </template>
      </div>
      <el-form-item v-else-if="parseIsShow(v, i)" v-bind="getFormItemBind(v, i)">
        <template #label>
          <span class="s-form__label-content">
            <render-comp v-if="v.labelRender" :render="v.labelRender" :context="getRenderProps(v, i)" />
            <slot v-else :name="getLabelSlotName(v)" v-bind="getRenderProps(v, i)">
              <img v-if="v.imgAttrs?.src" :src="v.imgAttrs?.src" class="s-form__label-image" v-bind="v.imgAttrs" />
              <s-icon
                v-else-if="v.imgAttrs?.name"
                :icon="v.imgAttrs?.name"
                class="s-form__label-icon"
                v-bind="v.imgAttrs"
              />
              <span v-if="getFieldSubLabel(v, i)" class="s-form__label-text">
                <s-tooltip :content="v.label" class="s-form__label-main" />
                <span class="s-form__label-sub">{{ getFieldSubLabel(v, i) }}</span>
              </span>
              <s-tooltip v-else :content="v.label" />
            </slot>
            <s-tooltip
              v-if="getFieldTooltip(v, i)"
              v-bind="getFieldTooltipAttrs(v, i)"
              :content="getFieldTooltip(v, i)"
              class="s-form__label-tooltip"
            >
              <s-icon icon="Warning" class="s-form__label-tooltip-icon" aria-label="字段说明" />
              <template #content>
                <span class="s-form__label-tooltip-content">
                  <SafeHtml
                    v-if="getFieldTooltipAttrs(v, i).dangerouslyUseHTMLString !== false"
                    class="s-form__label-tooltip-text"
                    :html="getFieldTooltip(v, i)"
                  />
                  <span v-else class="s-form__label-tooltip-text">{{ getFieldTooltip(v, i) }}</span>
                  <s-icon
                    v-if="getFieldTooltipCopy(v, getFieldTooltip(v, i)!)"
                    v-copy:click="getFieldTooltipCopy(v, getFieldTooltip(v, i)!)"
                    icon="CopyDocument"
                    class="s-form__label-tooltip-copy"
                    aria-label="复制字段说明"
                    title="复制字段说明"
                  />
                </span>
              </template>
            </s-tooltip>
          </span>
        </template>
        <template v-if="v.useSlot && getFieldSlotName(v)">
          <slot :name="getFieldSlotName(v)" v-bind="getRenderProps(v, i)"></slot>
        </template>
        <template v-else-if="v.render">
          <render-comp :render="v.render" :context="getRenderProps(v, i)" />
        </template>
        <template v-else>
          <component :is="v.comp || 's-input'" v-directives="v.directives" v-bind="getComponentAttrs(v, i)">
            <template v-for="(content, name) in v.slots || {}" :key="name" #[name]>
              <render-comp v-if="typeof content === 'function'" :render="content" :context="getRenderProps(v, i)" />
              <template v-else>{{ content }}</template>
            </template>
          </component>
        </template>
      </el-form-item>
    </template>
  </el-form>

  <s-flex v-if="shouldShowFooter" justify="center">
    <el-button type="primary" size="small" @click="submit">提交</el-button>
    <el-button type="" size="small" @click="resetFields">重置</el-button>
    <el-button type="danger" size="small" @click="clearValidate()">清除校验</el-button>
    <el-button type="danger" size="small" @click="showFormValue">查看form的值</el-button>
    <el-button type="danger" size="small" @click="showFieldListValue">查看fieldList的值</el-button>
  </s-flex>
</template>

<style lang="scss" scoped>
.s-form {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
}

.s-form--grow {
  display: grid;
  align-content: stretch;
  grid-template-columns: repeat(60, minmax(0, 1fr));
  grid-template-rows: repeat(var(--s-form-fixed-rows), max-content) minmax(0, 1fr);
  column-gap: 0;
  min-height: 0;
}

.s-form--grow.s-form--gap {
  column-gap: 0;
}

.s-form--grow .s-form__grow-item {
  display: flex;
  flex-direction: column;
  min-height: 0;
  margin-bottom: 0;
}

.s-form--grow .s-form__grow-item :deep(.el-form-item__content) {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

.s-form--grow .s-form__grow-item :deep(.el-textarea),
.s-form--grow .s-form__grow-item :deep(.el-textarea__inner) {
  height: 100%;
  min-height: 0;
}

.s-form--grow .s-form__title-item {
  grid-column: 1 / -1;
}

.s-form--gap {
  column-gap: var(--s-form-gap);
}

.s-form__title-item {
  flex: 0 0 100%;
  width: 100%;
}

.s-form__label-image {
  height: 16px;
}

.s-form__label-content {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  height: 100%;
  vertical-align: middle;
}

.s-form__label-text {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
  min-width: 0;
  line-height: 1.25;
}

.s-form__label-main {
  max-width: 100%;
}

.s-form__label-sub {
  max-width: 100%;
  margin-top: 2px;
  overflow: hidden;
  color: var(--el-text-color-secondary);
  font-size: 12px;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.s-form__label-icon {
  margin-right: 4px;
}

.s-form__label-tooltip-icon {
  display: inline-flex;
  align-items: center;
  align-self: center;
  flex: none;
  margin-left: 6px;
  position: relative;
  top: 2px;
  line-height: 1;
  color: var(--65);
  cursor: help;
}

.s-form__label-tooltip {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;

  :deep(.s-tooltip-box__text) {
    display: inline-flex;
    align-items: center;
    line-height: 1;
    vertical-align: middle;
  }
}

.s-form__label-tooltip-copy {
  display: inline-flex;
  align-items: center;
  align-self: center;
  flex: none;
  margin-left: 6px;
  cursor: pointer;
}

.s-form__label-tooltip-text {
  display: block;
  line-height: 1.2;
  margin-right: 6px;
}

.s-form__label-tooltip-content {
  display: inline-flex;
  align-items: center;
  line-height: 1;
}

.s-form--chenghua {
  --s-form-label-color: #000000;
  --s-form-font-family: 'PingFang SC', sans-serif;
}

.s-form--shijingshan {
  --s-form-label-color: #4b5563;
  --s-form-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.s-form--sybz {
  --s-form-label-color: var(--s-sybz-text-regular);
  --s-form-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.s-form--chenghua,
.s-form--shijingshan {
  font-family: var(--s-form-font-family);

  :deep(.el-form-item__label) {
    color: var(--s-form-label-color);
    font-weight: 500;
  }

  :deep(.el-form-item__error) {
    font-family: var(--s-form-font-family);
  }

  :deep(.el-form-item__label .s-tooltip-box__text) {
    color: inherit;
  }
}
.s-form--sybz {
  font-family: var(--s-form-font-family);

  :deep(.el-form-item__label) {
    color: var(--s-form-label-color);
    font-weight: 500;
  }

  :deep(.el-form-item__error) {
    font-family: var(--s-form-font-family);
  }

  :deep(.el-form-item__label .s-tooltip-box__text) {
    color: inherit;
  }
}
:deep(.el-form-item) {
  align-items: v-bind('formAlign');
  min-width: 0;

  .el-form-item__content {
    display: flex;
    align-items: stretch;

    > .el-input,
    > .el-select,
    > .el-date-editor,
    > .el-input-number,
    > .el-textarea,
    > .s-input,
    > .s-select,
    > .s-date-picker {
      width: 100%;
      height: 100%;
    }

    > .s-select.is-multiple:not(.has-custom-height) {
      height: auto;
    }
  }
}
</style>
