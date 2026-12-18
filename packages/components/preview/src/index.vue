<script setup lang="ts">
import { computed, createApp, h, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { processWidth } from '@sybz-components/utils'
import { useStyleProps } from '@/hooks/useStyleProps'
import useSizeAliases from '@/hooks/useSizeAliases'
import SDialog from '@/components/dialog/src/index.vue'
import SDocumentPreview from '@/components/documentPreview/src/index.vue'
import SMarkdown from '@/components/markdown/src/index.vue'
import type { MarkdownExposed } from '@/components/markdown/src/types'
import type { PreviewProps, PreviewType } from './types'

const props = withDefaults(defineProps<PreviewProps>(), {
  type: 'auto',
  mode: 'inline',
  download: true,
  fullscreen: true,
  disabled: false,
  width: '100%',
  height: '600',
})
defineOptions({ name: 'SPreview', inheritAttrs: false })
const { style } = useStyleProps()
const sizeProps = useSizeAliases(props)
const visible = ref(false)
const fullscreenActive = ref(false)
const loading = ref(false)
const error = ref('')
const content = ref('')
const contentType = ref('')
const dialogPreviewRef = ref<HTMLElement>()
const dialogMarkdownRef = ref<MarkdownExposed>()
watch(dialogMarkdownRef, (markdown) => markdown?.togglePreviewOnly(true), { flush: 'post' })
let controller: AbortController | undefined
const textLimit = 2 * 1024 * 1024
const tableRowLimit = 1000
function parseDelimited(text: string, separator: string) {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  let truncated = false
  const source = text.replace(/^\uFEFF/, '')
  for (let index = 0; index < source.length; index++) {
    const char = source[index]
    if (char === '"') {
      if (quoted && source[index + 1] === '"') {
        cell += '"'
        index++
      } else if (quoted || !cell) {
        quoted = !quoted
      } else {
        cell += char
      }
    } else if (!quoted && char === separator) {
      row.push(cell)
      cell = ''
    } else if (!quoted && (char === '\n' || char === '\r')) {
      row.push(cell)
      rows.push(row)
      if (rows.length >= tableRowLimit) {
        truncated = index < source.length - 1
        break
      }
      row = []
      cell = ''
      if (char === '\r' && source[index + 1] === '\n') index++
    } else {
      cell += char
    }
  }
  if (!truncated && (cell || row.length || (source && !/[\r\n]$/.test(source)))) {
    if (rows.length >= tableRowLimit) truncated = true
    else {
      row.push(cell)
      rows.push(row)
    }
  }
  return { rows, truncated }
}
const delimitedTable = computed(() => parseDelimited(content.value, resolvedType.value === 'tsv' ? '\t' : ','))
const extension = computed(() => {
  for (const value of [props.name, props.src]) {
    const path = (value || '').split('?')[0].split('#')[0]
    const ext = path
      .slice(path.lastIndexOf('/') + 1)
      .split('.')
      .pop()
      ?.toLowerCase()
    if (ext && ['txt', 'csv', 'tsv', 'md', 'markdown', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'xlsm'].includes(ext))
      return ext
  }
  return ''
})
const displayName = computed(() => {
  if (props.name) return props.name
  const filename = props.src.split('?')[0].split('#')[0].split('/').pop() || '文件预览'
  try {
    return decodeURIComponent(filename)
  } catch {
    return filename
  }
})
const resolvedType = computed<PreviewType>(() => {
  if (props.type !== 'auto') return props.type
  if (extension.value === 'txt') return 'txt'
  if (extension.value === 'csv') return 'csv'
  if (extension.value === 'tsv') return 'tsv'
  if (['md', 'markdown'].includes(extension.value)) return 'md'
  if (extension.value === 'pdf') return 'pdf'
  if (['doc', 'docx'].includes(extension.value)) return 'word'
  if (['xls', 'xlsx', 'xlsm'].includes(extension.value)) return 'excel'
  const type = contentType.value
  if (type.includes('pdf')) return 'pdf'
  if (type.includes('markdown')) return 'md'
  if (type.includes('tab-separated-values')) return 'tsv'
  if (type.includes('csv')) return 'csv'
  if (type.startsWith('text/')) return 'txt'
  if (type.includes('spreadsheet') || type.includes('excel')) return 'excel'
  if (type.includes('word') || type.includes('officedocument.wordprocessingml')) return 'word'
  return 'auto'
})
const frameStyle = computed(() => ({
  width: processWidth(sizeProps.value.width, true),
  height: processWidth(sizeProps.value.height, true),
}))
const dialogFrameStyle = computed(() => ({ width: '100%', height: '100%', minHeight: '0' }))

async function load() {
  controller?.abort()
  controller = new AbortController()
  const signal = controller.signal
  loading.value = true
  error.value = ''
  content.value = ''
  contentType.value = ''
  try {
    if (props.type === 'auto' && !extension.value) {
      try {
        const response = await fetch(props.src, { method: 'HEAD', signal })
        if (response.ok) contentType.value = (response.headers.get('content-type') || '').toLowerCase()
      } catch (caught) {
        if (signal.aborted) return
      }
    }
    if (['txt', 'md', 'csv', 'tsv'].includes(resolvedType.value)) {
      const response = await fetch(props.src, { signal })
      if (!response.ok) throw new Error(`文件加载失败（${response.status}）`)
      if (Number(response.headers.get('content-length')) > textLimit) throw new Error('文件较大，请下载后查看')
      const text = await response.text()
      if (text.length > textLimit) throw new Error('文件较大，请下载后查看')
      if (!signal.aborted) content.value = text
    }
  } catch (caught) {
    if (!signal.aborted) error.value = caught instanceof Error ? caught.message : '文件预览失败'
  } finally {
    if (!signal.aborted) loading.value = false
  }
}
function open() {
  if (props.mode !== 'dialog' || !props.src || props.disabled) return
  visible.value = true
  load()
}
function close() {
  visible.value = false
}
function waitForDocumentPreview() {
  const preview = dialogPreviewRef.value
  const selector = resolvedType.value === 'word' ? '.s-document-preview__word' : '.s-document-preview__excel'
  const container = preview?.querySelector(selector)
  if (!container || container.childElementCount || preview?.querySelector('.s-document-preview__fallback'))
    return Promise.resolve()
  return new Promise<void>((resolve) => {
    const observer = new MutationObserver(() => {
      if (container.childElementCount || preview?.querySelector('.s-document-preview__fallback')) finish()
    })
    const timer = window.setTimeout(finish, 15000)
    function finish() {
      observer.disconnect()
      window.clearTimeout(timer)
      resolve()
    }
    observer.observe(preview!, { childList: true, subtree: true })
  })
}
async function openInNewTab() {
  if (resolvedType.value === 'pdf') {
    if (props.src) window.setTimeout(close, 0)
    return
  }
  const tab = window.open('', '_blank')
  if (!tab) return
  tab.opener = null
  tab.document.title = props.title ?? displayName.value
  tab.document.body.textContent = '正在加载预览…'
  if (loading.value) {
    await new Promise<void>((resolve) => {
      const stop = watch(loading, (value) => {
        if (!value) {
          stop()
          resolve()
        }
      })
    })
  }
  await nextTick()
  if (resolvedType.value === 'word' || resolvedType.value === 'excel') await waitForDocumentPreview()
  const preview = dialogPreviewRef.value
  if (!preview || tab.closed) return
  const tabHead = tab.document.head
  const base = tab.document.createElement('base')
  base.href = document.baseURI
  tabHead.append(base)
  document.head
    .querySelectorAll('style, link[rel="stylesheet"]')
    .forEach((node) => tabHead.append(node.cloneNode(true)))
  tab.document.documentElement.className = document.documentElement.className
  tab.document.body.className = document.body.className
  tab.document.body.style.cssText = 'margin: 0; min-height: 100vh;'
  if (resolvedType.value === 'md' && !error.value) {
    const mountPoint = tab.document.createElement('div')
    const iconSymbol = document.querySelector('symbol[id^="md-editor-icon-"]')
    const iconSprite = iconSymbol?.closest('svg')
    tab.document.body.replaceChildren(...(iconSprite ? [iconSprite.cloneNode(true)] : []), mountPoint)
    if (!iconSprite) {
      const iconScript = document.querySelector<HTMLScriptElement>('script[id="md-editor-icon"][src]')
      if (iconScript?.src) {
        const script = tab.document.createElement('script')
        script.src = iconScript.src
        tab.document.head.append(script)
      }
    }
    const app = createApp({
      setup() {
        const markdownRef = ref<MarkdownExposed>()
        onMounted(() => markdownRef.value?.togglePreviewOnly(true))
        return () =>
          h(SMarkdown, {
            ref: markdownRef,
            source: content.value,
            editable: true,
            disabled: true,
            allowHtml: false,
            height: '100vh',
            breaks: true,
          })
      },
    })
    app.mount(mountPoint)
    tab.addEventListener('pagehide', () => app.unmount(), { once: true })
    close()
    return
  }
  const copy = preview.cloneNode(true) as HTMLElement
  copy.style.width = '100%'
  copy.style.height = '100vh'
  tab.document.body.replaceChildren(copy)
  close()
}
function onFullscreenEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !visible.value || !fullscreenActive.value) return
  event.preventDefault()
  event.stopImmediatePropagation()
  fullscreenActive.value = false
}
defineExpose({ open, close })
watch([() => props.src, () => props.name, () => props.type], () => {
  if (props.mode === 'inline' || visible.value) load()
})
watch(
  () => props.mode,
  (mode) => {
    if (mode === 'inline') load()
    else controller?.abort()
  },
)
watch(visible, (value) => {
  if (!value) {
    controller?.abort()
    fullscreenActive.value = false
  }
})
onMounted(() => {
  document.addEventListener('keydown', onFullscreenEscape, true)
  if (props.mode === 'inline' && props.src) load()
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onFullscreenEscape, true)
  controller?.abort()
})
</script>

<template>
  <span v-if="mode === 'dialog' && $slots.default" class="s-preview__trigger" @click="open">
    <slot />
  </span>
  <s-dialog
    v-if="mode === 'dialog'"
    v-model="visible"
    :title="title ?? displayName"
    w="1200"
    h="min(800px, calc(100dvh - 32px))"
    :show-footer="false"
    :body-style="{
      padding: 0,
    }"
    append-to-body
    fill-slot
    v-bind="$attrs"
    :class="{ 's-preview-dialog--fullscreen': fullscreenActive }"
    :fullscreen="fullscreenActive"
    :close-on-press-escape="!fullscreenActive"
  >
    <template v-if="download || fullscreen" #append>
      <s-flex align="center" gap="8">
        <s-button v-if="download" :href="src" download type="primary" size="small">下载文件</s-button>
        <span v-if="fullscreen" class="s-preview__fullscreen-actions">
          <s-button size="small" type="primary" content="ESC 退出全屏" @click="fullscreenActive = !fullscreenActive">
            {{ fullscreenActive ? '退出全屏' : '全屏显示' }}
          </s-button>

          <s-icon
            icon="top-right"
            content="在新标签页打开"
            :href="resolvedType === 'pdf' ? src : undefined"
            target="_blank"
            link
            type="success"
            @click="openInNewTab"
          />
        </span>
      </s-flex>
    </template>
    <div ref="dialogPreviewRef" class="s-preview s-preview--dialog" :style="[dialogFrameStyle, style]">
      <s-button
        v-if="fullscreenActive && resolvedType === 'pdf'"
        class="s-preview__exit-fullscreen"
        size="small"
        type="primary"
        @click="fullscreenActive = false"
      >
        退出全屏
      </s-button>
      <div v-if="loading" class="s-preview__status">正在加载预览…</div>
      <template v-else>
        <div v-if="error || resolvedType === 'auto'" class="s-preview__status">
          <slot name="fallback" :error="error">{{ error || '当前文件暂不支持在线预览，请下载后查看。' }}</slot>
        </div>
        <pre v-else-if="resolvedType === 'txt'" class="s-preview__text">{{ content }}</pre>
        <div v-else-if="resolvedType === 'csv' || resolvedType === 'tsv'" class="s-preview__table-wrap">
          <table class="s-preview__table">
            <tbody>
              <tr v-for="(row, rowIndex) in delimitedTable.rows" :key="rowIndex">
                <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
          <p v-if="delimitedTable.truncated" class="s-preview__table-notice">
            仅显示前 {{ tableRowLimit }} 行，请下载查看完整文件。
          </p>
        </div>
        <s-markdown
          v-else-if="resolvedType === 'md'"
          ref="dialogMarkdownRef"
          class="s-preview__markdown"
          :source="content"
          :editable="true"
          :disabled="true"
          :allow-html="false"
          h
          breaks
        />
        <s-document-preview v-else :src="src" :type="resolvedType" h="100%" :download="false">
          <template v-if="resolvedType !== 'word'" #fallback>当前环境无法在线预览，请下载文件后查看。</template>
        </s-document-preview>
      </template>
    </div>
  </s-dialog>
  <div v-else class="s-preview" :style="[frameStyle, style]">
    <div v-if="loading" class="s-preview__status">正在加载预览…</div>
    <template v-else>
      <div v-if="error || resolvedType === 'auto'" class="s-preview__status">
        <slot name="fallback" :error="error">{{ error || '当前文件暂不支持在线预览，请下载后查看。' }}</slot>
      </div>
      <pre v-else-if="resolvedType === 'txt'" class="s-preview__text">{{ content }}</pre>
      <div v-else-if="resolvedType === 'csv' || resolvedType === 'tsv'" class="s-preview__table-wrap">
        <table class="s-preview__table">
          <tbody>
            <tr v-for="(row, rowIndex) in delimitedTable.rows" :key="rowIndex">
              <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
        <p v-if="delimitedTable.truncated" class="s-preview__table-notice">
          仅显示前 {{ tableRowLimit }} 行，请下载查看完整文件。
        </p>
      </div>
      <s-markdown
        v-else-if="resolvedType === 'md'"
        class="s-preview__markdown"
        :source="content"
        :editable="false"
        :disabled="false"
        :allow-html="false"
        breaks
      />
      <s-document-preview v-else :src="src" :type="resolvedType" h="100%" :download="false">
        <template v-if="resolvedType !== 'word'" #fallback>当前环境无法在线预览，请下载文件后查看。</template>
      </s-document-preview>
    </template>
  </div>
</template>

<style scoped>
.s-preview {
  position: relative;
  min-height: 120px;
  overflow: auto;
}
.s-preview--dialog {
  min-height: 0;
}
.s-preview__exit-fullscreen {
  position: absolute;
  top: 10px;
  right: 180px;
  z-index: 1;
}
:global(.s-preview-dialog--fullscreen > .el-dialog__header) {
  display: none;
}
:global(.s-preview-dialog--fullscreen > .el-dialog__body) {
  height: 100dvh;
  padding: 0;
}
:global(.s-preview-dialog--fullscreen > .el-dialog__body > .dialog_fullscreen) {
  height: 100dvh;
}
.s-preview__trigger {
  display: inline-block;
  max-width: 100%;
  vertical-align: middle;
}
.s-preview__status {
  display: grid;
  min-height: 120px;
  place-items: center;
  color: var(--el-text-color-secondary);
  text-align: center;
}
.s-preview__text {
  margin: 0;
  padding: 16px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: inherit;
}
.s-preview__table-wrap {
  padding: 16px;
  overflow: auto;
}
.s-preview__table {
  border-collapse: collapse;
  background: #fff;
  font-size: 13px;
}
.s-preview__table td {
  min-width: 80px;
  padding: 6px 8px;
  border: 1px solid var(--el-border-color-light);
  white-space: pre-wrap;
}
.s-preview__table-notice {
  color: var(--el-text-color-secondary);
  font-size: 12px;
}
.s-preview__markdown {
  overflow-wrap: anywhere;
}
.s-preview__download {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 15px;
  border-radius: var(--el-border-radius-base);
  background: var(--el-color-primary);
  color: #fff;
  text-decoration: none;
  font-size: 14px;
}
.s-preview__download:hover,
.s-preview__download:focus-visible {
  background: var(--el-color-primary-light-3);
  color: #fff;
}
.s-preview__fullscreen-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
</style>
