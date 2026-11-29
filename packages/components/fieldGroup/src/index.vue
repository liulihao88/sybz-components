<script setup lang="ts">
import { inject, onBeforeUnmount, provide } from 'vue'
import { $toast, getValidateStatusMessage } from '@sybz-components/utils'
import { S_FIELD_GROUP_KEY } from '@/hooks/useFieldGroup'
import type { SFieldGroupFieldApi } from '@/hooks/useFieldGroup'
import type { SFieldGroupProps, SFieldValidateResult, SybzRecord } from '@/types/component-props'

defineOptions({
  name: 'SFieldGroup',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SFieldGroupProps>(), {
  detail: false,
  showMessage: true,
})

/** 与 s-form 的 validate 参数保持一致 */
interface SFieldGroupValidateOptions {
  message?: string
  detail?: boolean
  showMessage?: boolean
}

const parentGroup = inject(S_FIELD_GROUP_KEY, null)
// 组件实例不需要响应式，用普通数组收集即可，避免把组件实例包成响应式对象。
const fields: SFieldGroupFieldApi[] = []

const register = (field: SFieldGroupFieldApi) => {
  if (!fields.includes(field)) {
    fields.push(field)
  }
}

const unregister = (field: SFieldGroupFieldApi) => {
  const index = fields.indexOf(field)

  if (index !== -1) {
    fields.splice(index, 1)
  }
}

provide(S_FIELD_GROUP_KEY, { register, unregister })

const validateField = async (field: SFieldGroupFieldApi): Promise<SFieldValidateResult> => {
  try {
    if (field.validateResult) {
      return await field.validateResult()
    }

    return { valid: (await field.validate({ showMessage: false })) !== false, message: '' }
  } catch {
    return { valid: false, message: '' }
  }
}

// 与 s-form 一致：先收集 el-form 风格的错误状态，再统一提示，失败时由 validate 抛错。
const collectStatus = async (showMessage: boolean, detail: boolean, message?: string): Promise<SybzRecord> => {
  const results = await Promise.all(fields.map(validateField))
  const status: SybzRecord = {}

  results.forEach((result, index) => {
    if (result.valid) {
      return
    }

    // 错误状态形如 { 字段标题: [{ message }] }，字段标题用于 detail 和 catch 到的 status。
    const label = fields[index].label?.() || `字段${index + 1}`
    const fieldErrors = (status[label] ||= []) as SFieldValidateResult[]
    fieldErrors.push(result)
  })

  const fieldNames = Object.keys(status)

  if (fieldNames.length && showMessage) {
    const toastMessage = message === undefined ? getValidateStatusMessage(status) : message
    if (toastMessage) $toast(detail ? toastMessage + fieldNames.join(',') : toastMessage, 'e')
  }

  return status
}

const validate = async (options: SFieldGroupValidateOptions = {}): Promise<SybzRecord> => {
  const status = await collectStatus(
    options.showMessage ?? props.showMessage,
    options.detail ?? props.detail,
    options.message ?? props.message,
  )

  if (Object.keys(status).length) {
    throw status
  }

  return status
}

const validateResult = async (): Promise<SFieldValidateResult> => {
  const status = await collectStatus(false, false)
  const valid = !Object.keys(status).length

  return { valid, message: valid ? '' : getValidateStatusMessage(status) }
}

const clearValidate = () => {
  fields.forEach((field) => field.clearValidate())
}

if (parentGroup) {
  const fieldApi: SFieldGroupFieldApi = {
    // 外层分组优先使用 validateResult 汇总结果，这里只保留布尔契约。
    validate: async (options) => {
      await validate(options)
      return true
    },
    validateResult,
    clearValidate,
  }
  parentGroup.register(fieldApi)
  onBeforeUnmount(() => parentGroup.unregister(fieldApi))
}

defineExpose({ validate, clearValidate })
</script>

<template>
  <slot />
</template>
