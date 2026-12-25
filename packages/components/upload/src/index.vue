<template>
  <el-upload
    ref="uploadRef"
    v-bind="uploadAttrs"
    v-model:file-list="internalFiles"
    :style="style"
    :http-request="requestHandler"
    :before-upload="handleBeforeUpload"
    @change="handleChange"
  >
    <template v-for="(_, name) in forwardedSlots" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>

    <slot v-if="$slots.default" />
    <div v-else class="s-upload__trigger">
      <el-icon class="s-upload__icon"><UploadFilled /></el-icon>
      <span class="s-upload__placeholder">{{ placeholder }}</span>
      <span v-if="resolvedTip" class="s-upload__tip">{{ resolvedTip }}</span>
    </div>
  </el-upload>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs, useSlots, watch } from 'vue'
import { ElMessage, ElUpload } from 'element-plus'
import { UploadFilled } from '@element-plus/icons-vue'
import { ajaxUpload } from 'element-plus/es/components/upload/src/ajax'
import type {
  UploadFile,
  UploadFiles,
  UploadInstance,
  UploadRawFile,
  UploadRequestHandler,
  UploadUserFile,
} from 'element-plus'
import type { SUploadCancel, SUploadRequest, SUploadValidationError } from './type'
import { useStyleProps } from '@/hooks/useStyleProps'
import { validateFile } from './validateFile'

defineOptions({
  name: 'SUpload',
  inheritAttrs: false,
})

interface SUploadSelfProps {
  modelValue?: UploadUserFile[]
  maxFileSizeBytes?: number
  request?: SUploadRequest
  cancel?: SUploadCancel
  showValidationMessage?: boolean
  placeholder?: string
  tip?: string
}

const props = withDefaults(defineProps<SUploadSelfProps>(), {
  modelValue: () => [],
  maxFileSizeBytes: Infinity,
  request: undefined,
  cancel: undefined,
  showValidationMessage: true,
  placeholder: '拖拽文件到此处，或点击上传',
  tip: '',
})

const emit = defineEmits<{
  'update:modelValue': [files: UploadUserFile[]]
  change: [file: UploadFile, files: UploadFiles]
  'validation-error': [error: SUploadValidationError]
}>()

const attrs = useAttrs()
const slots = useSlots()
const { style } = useStyleProps()
const uploadRef = ref<UploadInstance>()
const internalFiles = ref<UploadUserFile[]>([...props.modelValue])
watch(
  () => props.modelValue,
  (files) => {
    internalFiles.value = [...files]
  },
)

const forwardedSlots = computed(() => Object.fromEntries(Object.entries(slots).filter(([name]) => name !== 'default')))

const uploadAttrs = computed<Record<string, unknown>>(() => ({
  action: '#',
  drag: true,
  ...attrs,
}))

const accept = computed(() => (typeof uploadAttrs.value.accept === 'string' ? uploadAttrs.value.accept : ''))

const formatSize = (bytes: number) => {
  if (bytes >= 1024 ** 3) return `${Number((bytes / 1024 ** 3).toFixed(2))}GB`
  if (bytes >= 1024 ** 2) return `${Number((bytes / 1024 ** 2).toFixed(2))}MB`
  if (bytes >= 1024) return `${Number((bytes / 1024).toFixed(2))}KB`
  return `${bytes}B`
}

const resolvedTip = computed(() => {
  if (props.tip) return props.tip
  const parts: string[] = []
  if (accept.value) parts.push(`支持 ${accept.value}`)
  if (Number.isFinite(props.maxFileSizeBytes)) {
    parts.push(`单个文件不超过 ${formatSize(props.maxFileSizeBytes)}`)
  }
  return parts.join('，')
})

const isAccepted = (file: File) => {
  const tokens = accept.value
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
  if (!tokens.length || tokens.includes('*/*')) return true

  const fileType = file.type.toLowerCase()
  const extension = file.name.includes('.') ? `.${file.name.split('.').pop()?.toLowerCase()}` : ''
  return tokens.some((token) => {
    if (token.startsWith('.')) return extension === token
    if (token.endsWith('/*')) return fileType.startsWith(token.slice(0, -1))
    return fileType === token
  })
}

const rejectFile = (error: SUploadValidationError) => {
  emit('validation-error', error)
  if (props.showValidationMessage) ElMessage.error(error.message)
  return false
}

// 选择与上传流程共用同一校验任务，避免自动上传时重复读取和重复提示。
const fileChecks = new WeakMap<UploadRawFile, Promise<boolean>>()
const checkFile = (file: UploadRawFile) => {
  const existing = fileChecks.get(file)
  if (existing) return existing
  const task = (async () => {
    const invalidReason = await validateFile(file, file.name)
    if (!invalidReason) return true
    return rejectFile({ file, reason: 'integrity', message: `文件 ${file.name}：${invalidReason}` })
  })()
  fileChecks.set(file, task)
  return task
}

const handleBeforeUpload = async (file: UploadRawFile) => {
  if (!isAccepted(file)) {
    return rejectFile({ file, reason: 'type', message: `文件 ${file.name} 的类型不符合要求` })
  }
  if (file.size > props.maxFileSizeBytes) {
    return rejectFile({
      file,
      reason: 'size',
      message: `文件 ${file.name} 不能超过 ${formatSize(props.maxFileSizeBytes)}`,
    })
  }

  if (!(await checkFile(file))) return false

  const beforeUpload = attrs.beforeUpload ?? attrs['before-upload']
  if (typeof beforeUpload !== 'function') return true
  const result = await beforeUpload(file)
  if (result === false) {
    emit('validation-error', { file, reason: 'before-upload', message: `文件 ${file.name} 未通过上传校验` })
  }
  if (result instanceof Blob && result !== file) {
    const invalidReason = await validateFile(result, result instanceof File ? result.name : file.name)
    if (invalidReason) {
      return rejectFile({ file, reason: 'integrity', message: `文件 ${file.name}：${invalidReason}` })
    }
  }
  return result
}

const requestHandler: UploadRequestHandler = (options) => {
  if (props.request) {
    const { file, ...context } = options
    return props.request(file, context)
  }
  const nativeRequest = attrs.httpRequest ?? attrs['http-request']
  if (typeof nativeRequest === 'function') return nativeRequest(options)
  return ajaxUpload(options)
}

const pendingFiles = new Set<UploadRawFile>()
const handleChange = async (file: UploadFile, files: UploadFiles) => {
  if (file.status === 'ready' && file.raw) {
    pendingFiles.add(file.raw)
    const valid = await checkFile(file.raw)
    pendingFiles.delete(file.raw)
    const currentFiles = internalFiles.value
    // 文件可能在异步校验期间被用户移除或清空，不再将它加回列表。
    if (!currentFiles?.some((item) => item.uid === file.uid)) return
    if (!valid) {
      internalFiles.value = currentFiles.filter((item) => item.uid !== file.uid)
      if (file.url?.startsWith('blob:')) URL.revokeObjectURL(file.url)
      if (!pendingFiles.size) emit('update:modelValue', internalFiles.value)
      return
    }
    files = currentFiles as UploadFiles
  }
  if (pendingFiles.size) return
  const validatedFiles = files
  emit('update:modelValue', validatedFiles)
  emit('change', file, validatedFiles)
}

const cancel = async (file?: UploadFile | UploadRawFile, remove = true) => {
  if (!file) {
    props.modelValue
      .filter((item) => item.status === 'uploading')
      .forEach((item) => uploadRef.value?.abort(item as UploadFile))
    return
  }
  const uploadFile = 'raw' in file ? file : undefined
  const rawFile = uploadFile?.raw ?? (file instanceof File ? file : undefined)
  if ('status' in file) uploadRef.value?.abort(file)
  if (rawFile && props.cancel) {
    await props.cancel(rawFile, {
      action: String(uploadAttrs.value.action ?? '#'),
      method: String(uploadAttrs.value.method ?? 'post'),
      data: (uploadAttrs.value.data ?? {}) as Record<string, string | Blob | [Blob, string]>,
      filename: String(uploadAttrs.value.name ?? 'file'),
      headers: (uploadAttrs.value.headers ?? {}) as Headers | Record<string, string | number | null | undefined>,
      onError: () => undefined,
      onProgress: () => undefined,
      onSuccess: () => undefined,
      withCredentials: Boolean(uploadAttrs.value.withCredentials),
    })
  }
  if (remove && 'status' in file) await uploadRef.value?.handleRemove(file)
}

defineExpose({
  abort: (...args: Parameters<UploadInstance['abort']>) => uploadRef.value?.abort(...args),
  clearFiles: (...args: Parameters<UploadInstance['clearFiles']>) => uploadRef.value?.clearFiles(...args),
  handleStart: (...args: Parameters<UploadInstance['handleStart']>) => uploadRef.value?.handleStart(...args),
  handleRemove: (...args: Parameters<UploadInstance['handleRemove']>) => uploadRef.value?.handleRemove(...args),
  submit: () => uploadRef.value?.submit(),
  cancel,
})
</script>

<style scoped lang="scss">
.s-upload__trigger {
  min-height: 148px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  color: var(--el-text-color-regular);
}

.s-upload__icon {
  font-size: 32px;
  color: var(--el-color-primary);
}

.s-upload__placeholder {
  line-height: 22px;
}

.s-upload__tip {
  max-width: 100%;
  color: var(--el-text-color-secondary);
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}
</style>
