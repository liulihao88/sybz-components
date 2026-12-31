<template>
  <div class="s-onlyoffice" :style="[frameStyle, style]">
    <div v-if="error" class="s-onlyoffice__message" role="alert">{{ error }}</div>
    <div v-show="!error" :id="editorId" ref="editorRef" class="s-onlyoffice__editor" />
    <div v-if="loading" class="s-onlyoffice__loading">正在加载 OnlyOffice…</div>
    <input
      ref="fileInputRef"
      class="s-onlyoffice__file-input"
      type="file"
      accept=".docx,.doc,.odt,.rtf,.pptx,.ppt,.odp,.xlsx,.xls,.ods"
      @change="onFileChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import JSZip from 'jszip'
import { processWidth } from '@sybz-components/utils'
import useSizeAliases from '@/hooks/useSizeAliases'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { DocEmits, DocExposed, DocProps } from './types'

interface OnlyOfficeEditor {
  destroyEditor: () => void
  downloadAs: () => void
}

interface OnlyOfficeEvent {
  data?: unknown
}

declare global {
  interface Window {
    DocsAPI?: {
      DocEditor: new (id: string, config: Record<string, unknown>) => OnlyOfficeEditor
    }
  }
}

defineOptions({ name: 'SOnlyoffice' })

const props = withDefaults(defineProps<DocProps>(), {
  src: '',
  file: undefined,
  name: '',
  editable: true,
  plugins: false,
  ai: false,
  width: '100%',
  height: '700px',
  documentServerUrl: 'http://localhost:38080',
  jwtSecret: '',
  token: '',
  callbackUrl: '',
  uploadUrl: '',
  proxyUrl: '',
  serverHost: 'host.docker.internal',
  lang: 'zh-CN',
})
const emit = defineEmits<DocEmits>()
const { style } = useStyleProps()
const sizeProps = useSizeAliases(props)
const frameStyle = computed(() => ({
  width: processWidth(sizeProps.value.width, true),
  height: processWidth(sizeProps.value.height, true),
}))

const editorId = `s-onlyoffice-${useId()}`
const editorRef = ref<HTMLDivElement>()
const fileInputRef = ref<HTMLInputElement>()
const localFile = ref<File>()
const loading = ref(false)
const ready = ref(false)
const error = ref('')

let editor: OnlyOfficeEditor | undefined
let loadVersion = 0
let mounted = false
let apiPromise: Promise<void> | undefined
let downloadResolver: ((blob: Blob | undefined) => void) | undefined

const WORD_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function textToBase64Url(value: string) {
  return bytesToBase64Url(new TextEncoder().encode(value))
}

async function createToken(config: Record<string, unknown>) {
  const header = textToBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = textToBase64Url(JSON.stringify(config))
  const content = `${header}.${payload}`
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(props.jwtSecret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(content))
  return `${content}.${bytesToBase64Url(new Uint8Array(signature))}`
}

function ensureApi() {
  if (window.DocsAPI) return Promise.resolve()
  if (apiPromise) return apiPromise
  const url = `${props.documentServerUrl.replace(/\/$/, '')}/web-apps/apps/api/documents/api.js`
  apiPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = url
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      apiPromise = undefined
      reject(new Error('OnlyOffice api.js 加载失败'))
    }
    document.head.appendChild(script)
  })
  return apiPromise
}

/** Document Server 在容器里，localhost 指向容器自身，本地开发需要换成宿主机地址 */
function toServerUrl(value: string) {
  const url = new URL(value, window.location.href)
  if (['localhost', '127.0.0.1', '::1'].includes(url.hostname)) url.hostname = props.serverHost
  return url.href
}

function filenameFromUrl(value: string) {
  const path = new URL(value, window.location.href).pathname
  return decodeURIComponent(path.split('/').pop() || '文档.docx')
}

function buildConfig(url: string, title: string) {
  const fileType = (title.split('?')[0].split('.').pop() || 'docx').toLowerCase()
  const config: Record<string, unknown> = {
    documentType: ['ppt', 'pptx', 'odp'].includes(fileType)
      ? 'slide'
      : ['xls', 'xlsx', 'ods'].includes(fileType)
        ? 'cell'
        : 'word',
    document: {
      fileType,
      key: `sdoc-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title,
      url,
      permissions: {
        edit: props.editable,
        download: true,
        print: true,
        review: props.editable,
        comment: props.editable,
      },
    },
    editorConfig: {
      lang: props.lang,
      mode: props.editable ? 'edit' : 'view',
      user: { id: 's-onlyoffice-user', name: 's-onlyoffice' },
      callbackUrl: props.callbackUrl || undefined,
      customization: {
        autosave: true,
        forcesave: true,
        compactHeader: false,
        uiTheme: 'theme-light',
        plugins: props.plugins,
        ai: { disabled: !props.ai },
      },
    },
    height: '100%',
    width: '100%',
    type: 'desktop',
  }
  return config
}

async function uploadFile(file: File) {
  if (!props.uploadUrl) throw new Error('未配置 uploadUrl，无法上传本地文件')
  const response = await fetch(props.uploadUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'X-Filename': encodeURIComponent(file.name),
    },
    body: file,
  })
  if (!response.ok) throw new Error(`文件上传失败（${response.status}）`)
  return (await response.json()) as { url: string; name?: string }
}

async function resolveDocument() {
  const input = localFile.value || props.file
  if (input) {
    const uploaded = await uploadFile(input)
    return { url: uploaded.url, title: props.name || uploaded.name || input.name }
  }
  if (!props.src) throw new Error('请配置 src 或 file')
  return { url: toServerUrl(props.src), title: props.name || filenameFromUrl(props.src) }
}

function destroyEditor() {
  try {
    editor?.destroyEditor()
  } catch {
    // 编辑器已销毁
  }
  editor = undefined
  if (editorRef.value) editorRef.value.innerHTML = ''
}

function resolveDownload(blob: Blob | undefined) {
  const resolve = downloadResolver
  downloadResolver = undefined
  resolve?.(blob)
}

function extractDownloadUrl(event: OnlyOfficeEvent) {
  const payload = event.data as
    | string
    | { url?: string; fileUrl?: string; data?: string | { url?: string } }
    | undefined
  if (typeof payload === 'string') return payload
  if (typeof payload?.data === 'string') return payload.data
  return payload?.url || payload?.fileUrl || payload?.data?.url
}

async function onDownloadAs(event: OnlyOfficeEvent) {
  const url = extractDownloadUrl(event)
  if (!url) {
    resolveDownload(undefined)
    return
  }
  try {
    const proxy = props.proxyUrl || (props.uploadUrl ? new URL('/proxy', props.uploadUrl).href : '')
    const target = proxy ? `${proxy}?url=${encodeURIComponent(url)}` : url
    const response = await fetch(target)
    resolveDownload(response.ok ? await response.blob() : undefined)
  } catch {
    resolveDownload(undefined)
  }
}

function getBlob() {
  if (!ready.value || !editor) return Promise.resolve(undefined)
  return new Promise<Blob | undefined>((resolve) => {
    resolveDownload(undefined)
    downloadResolver = resolve
    editor!.downloadAs()
    setTimeout(() => {
      if (downloadResolver === resolve) resolveDownload(undefined)
    }, 20000)
  })
}

async function download() {
  const blob = await getBlob()
  if (!blob) return
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = props.name || '文档.docx'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
  emit('download', blob)
}

async function getText() {
  const blob = await getBlob()
  if (!blob) return ''
  try {
    const zip = await JSZip.loadAsync(blob)
    const file = zip.file('word/document.xml')
    if (!file) return ''
    const document = new DOMParser().parseFromString(await file.async('text'), 'application/xml')
    return Array.from(document.getElementsByTagNameNS(WORD_NS, 'p'))
      .map((paragraph) =>
        Array.from(paragraph.getElementsByTagNameNS(WORD_NS, 't'))
          .map((node) => node.textContent || '')
          .join(''),
      )
      .join('\n')
  } catch {
    return ''
  }
}

function openFile() {
  if (!props.uploadUrl) {
    const message = '未配置 uploadUrl，无法上传本地文件'
    error.value = message
    emit('error', message)
    return
  }
  if (!fileInputRef.value) return
  fileInputRef.value.value = ''
  fileInputRef.value.click()
}

function onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  localFile.value = file
  void load()
}

async function load() {
  const version = ++loadVersion
  loading.value = true
  ready.value = false
  error.value = ''
  try {
    const document = await resolveDocument()
    if (version !== loadVersion) return
    await ensureApi()
    if (version !== loadVersion) return
    destroyEditor()
    const config = buildConfig(document.url, document.title)
    if (props.token) config.token = props.token
    else if (props.jwtSecret) config.token = await createToken(config)
    if (version !== loadVersion) return
    config.events = {
      onDocumentReady: () => {
        ready.value = true
        emit('ready')
      },
      onDocumentStateChange: (event: OnlyOfficeEvent) => {
        if (event.data) emit('change')
      },
      onError: (event: OnlyOfficeEvent) => {
        const payload = event.data as { errorDescription?: string; errorCode?: number } | undefined
        const message = payload?.errorDescription || `OnlyOffice 错误（${payload?.errorCode ?? '未知'}）`
        error.value = message
        emit('error', message)
      },
      onDownloadAs,
    }
    editor = new window.DocsAPI!.DocEditor(editorId, config)
    loading.value = false
  } catch (caught) {
    loading.value = false
    error.value = caught instanceof Error ? caught.message : 'OnlyOffice 加载失败'
    emit('error', error.value)
  }
}

async function reload() {
  await load()
}

watch(
  () => props.src,
  () => {
    localFile.value = undefined
    if (mounted) void load()
  },
)
watch(
  () => props.file,
  (file) => {
    if (file) localFile.value = undefined
    if (mounted) void load()
  },
)
watch(
  () => props.editable,
  () => {
    if (mounted) void load()
  },
)

onMounted(() => {
  mounted = true
  void load()
})

onBeforeUnmount(() => {
  mounted = false
  ++loadVersion
  resolveDownload(undefined)
  destroyEditor()
})

defineExpose<DocExposed>({ download, getBlob, getText, openFile, reload })
</script>

<style scoped>
.s-onlyoffice {
  position: relative;
  display: block;
  min-height: 320px;
  overflow: hidden;
  background: #f3f3f3;
}
.s-onlyoffice__editor {
  width: 100%;
  height: 100%;
}
.s-onlyoffice__editor :deep(iframe) {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
.s-onlyoffice__file-input {
  display: none;
}
.s-onlyoffice__message {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 24px;
  color: var(--el-color-danger);
  text-align: center;
}
.s-onlyoffice__loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color-light);
}
</style>
