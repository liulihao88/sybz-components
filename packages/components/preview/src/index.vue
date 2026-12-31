<script setup lang="ts">
import { computed, createApp, defineAsyncComponent, h, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { processWidth } from '@sybz-components/utils'
import { useStyleProps } from '@/hooks/useStyleProps'
import useSizeAliases from '@/hooks/useSizeAliases'
import SDialog from '@/components/dialog/src/index.vue'
import SImage from '@/components/image/src/index.vue'
import type { JsonData } from '@/components/json/src/types'
import SMarkdown from '@/components/markdown/src/index.vue'
import type { MarkdownExposed } from '@/components/markdown/src/types'
import SPreviewWord from './wordPreview.vue'
import SPreviewDocument from './previewDocument.vue'
import type { PreviewOfficeType, PreviewProps, PreviewType } from './types'

const SJson = defineAsyncComponent(() => import('@/components/json/src/index.vue'))

const props = withDefaults(defineProps<PreviewProps>(), {
  type: 'auto',
  mode: 'inline',
  download: true,
  fullscreen: true,
  disabled: false,
  onlyoffice: true,
  width: '100%',
  height: '600',
})
defineOptions({ name: 'SPreview', inheritAttrs: false })
const { style } = useStyleProps()
const sizeProps = useSizeAliases(props)
const visible = ref(false)
const newTabOpened = ref(false)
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
const textPreviewTypes = ['txt', 'md', 'csv', 'tsv', 'json']
const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'svg', 'ico', 'avif']
const audioExtensions = ['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac']
const videoExtensions = ['mp4', 'webm', 'ogv', 'mov', 'm4v']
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
    if (
      ext &&
      [
        'txt',
        'csv',
        'tsv',
        'json',
        'md',
        'markdown',
        'pdf',
        'jpg',
        'jpeg',
        'png',
        'gif',
        'webp',
        'bmp',
        'svg',
        'ico',
        'avif',
        'mp3',
        'wav',
        'ogg',
        'oga',
        'm4a',
        'aac',
        'flac',
        'mp4',
        'webm',
        'ogv',
        'mov',
        'm4v',
        'doc',
        'docx',
        'xls',
        'xlsx',
        'xlsm',
        'ppt',
        'pptx',
        'odp',
      ].includes(ext)
    )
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
  if (imageExtensions.includes(extension.value)) return 'image'
  if (audioExtensions.includes(extension.value)) return 'audio'
  if (videoExtensions.includes(extension.value)) return 'video'
  if (extension.value === 'json') return 'json'
  if (['doc', 'docx'].includes(extension.value)) return 'word'
  if (['xls', 'xlsx', 'xlsm'].includes(extension.value)) return 'excel'
  if (['ppt', 'pptx', 'odp'].includes(extension.value)) return 'ppt'
  const type = contentType.value
  if (type.includes('pdf')) return 'pdf'
  if (type.includes('markdown')) return 'md'
  if (type.includes('tab-separated-values')) return 'tsv'
  if (type.includes('csv')) return 'csv'
  if (type.includes('json')) return 'json'
  if (type.startsWith('image/')) return 'image'
  if (type.startsWith('audio/')) return 'audio'
  if (type.startsWith('video/')) return 'video'
  if (type.startsWith('text/')) return 'txt'
  if (type.includes('spreadsheet') || type.includes('excel')) return 'excel'
  if (type.includes('presentation') || type.includes('powerpoint')) return 'ppt'
  if (type.includes('word') || type.includes('officedocument.wordprocessingml')) return 'word'
  return 'auto'
})
const isDirectOpen = computed(() => ['pdf', 'image', 'audio', 'video'].includes(resolvedType.value))
const jsonPreview = computed<{ valid: boolean; data?: JsonData }>(() => {
  if (resolvedType.value !== 'json') return { valid: false }
  try {
    return { valid: true, data: JSON.parse(content.value.replace(/^\uFEFF/, '')) as JsonData }
  } catch {
    return { valid: false }
  }
})
const isOfficePreview = computed(() => ['word', 'excel', 'ppt'].includes(resolvedType.value))
const officeType = computed<PreviewOfficeType>(() =>
  isOfficePreview.value ? (resolvedType.value as PreviewOfficeType) : 'word',
)
const previewDocumentType = computed<'auto' | 'pdf' | 'word' | 'excel'>(() => {
  const type = resolvedType.value
  return type === 'word' || type === 'excel' || type === 'pdf' || type === 'auto' ? type : 'auto'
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
    if (textPreviewTypes.includes(resolvedType.value)) {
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
  newTabOpened.value = false
  visible.value = true
  load()
}
function close() {
  visible.value = false
}
function dismissForNewTab() {
  close()
  newTabOpened.value = true
}
async function openInNewTab() {
  if (isDirectOpen.value) {
    if (props.src) {
      close()
      window.setTimeout(() => {
        if (!visible.value) newTabOpened.value = true
      }, 0)
    }
    return
  }
  const tab = window.open('', '_blank')
  if (!tab) return
  const type = resolvedType.value
  const src = props.src
  const loadedContent = content.value
  const isLoading = loading.value
  const preview =
    type === 'md' || type === 'word' || type === 'excel' || type === 'ppt' || type === 'json'
      ? undefined
      : (dialogPreviewRef.value?.cloneNode(true) as HTMLElement | undefined)
  tab.opener = null
  tab.document.title = props.title ?? displayName.value
  tab.document.body.textContent = '正在加载预览…'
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
  dismissForNewTab()
  if (type === 'word' || type === 'excel' || type === 'ppt') {
    const mountPoint = tab.document.createElement('div')
    tab.document.body.replaceChildren(mountPoint)
    // A new browser tab needs its own Vue application.
    // eslint-disable-next-line vue/one-component-per-file
    const app = createApp(SPreviewDocument, {
      src,
      type: type === 'ppt' ? 'auto' : type,
      height: '100vh',
      download: type === 'ppt',
    })
    app.mount(mountPoint)
    tab.addEventListener('pagehide', () => app.unmount(), { once: true })
    return
  }
  let tabContent = loadedContent
  if (isLoading && textPreviewTypes.includes(type)) {
    try {
      const response = await fetch(src)
      if (!response.ok) throw new Error(`文件加载失败（${response.status}）`)
      if (Number(response.headers.get('content-length')) > textLimit) throw new Error('文件较大，请下载后查看')
      tabContent = await response.text()
      if (tabContent.length > textLimit) throw new Error('文件较大，请下载后查看')
    } catch (caught) {
      if (!tab.closed) tab.document.body.textContent = caught instanceof Error ? caught.message : '文件预览失败'
      return
    }
  }
  if (tab.closed) return
  if (type === 'md' && !error.value) {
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
    // A new browser tab needs its own Vue application.
    // eslint-disable-next-line vue/one-component-per-file
    const app = createApp({
      setup() {
        const markdownRef = ref<MarkdownExposed>()
        onMounted(() => markdownRef.value?.togglePreviewOnly(true))
        return () =>
          h(SMarkdown, {
            ref: markdownRef,
            source: tabContent,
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
    return
  }
  if (type === 'json') {
    const text = tab.document.createElement('pre')
    text.style.cssText =
      'margin: 0; padding: 16px; white-space: pre-wrap; overflow-wrap: anywhere; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;'
    try {
      text.textContent = JSON.stringify(JSON.parse(tabContent), null, 2)
    } catch {
      text.textContent = tabContent
    }
    tab.document.body.replaceChildren(text)
    return
  }
  if (isLoading && type === 'txt') {
    const text = tab.document.createElement('pre')
    text.style.cssText = 'margin: 0; padding: 16px; white-space: pre-wrap; overflow-wrap: anywhere;'
    text.textContent = tabContent
    tab.document.body.replaceChildren(text)
  } else if (isLoading && (type === 'csv' || type === 'tsv')) {
    const table = tab.document.createElement('table')
    table.style.cssText = 'border-collapse: collapse; font: inherit;'
    for (const row of parseDelimited(tabContent, type === 'tsv' ? '\t' : ',').rows) {
      const tr = tab.document.createElement('tr')
      for (const cell of row) {
        const td = tab.document.createElement('td')
        td.style.cssText = 'min-width: 80px; padding: 6px 8px; border: 1px solid #ddd; white-space: pre-wrap;'
        td.textContent = cell
        tr.append(td)
      }
      table.append(tr)
    }
    tab.document.body.replaceChildren(table)
  } else if (preview) {
    preview.style.width = '100%'
    preview.style.height = '100vh'
    tab.document.body.replaceChildren(preview)
  }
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
    v-if="mode === 'dialog' && !newTabOpened"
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
        <a v-if="download" class="s-preview__action" :href="src" :download="displayName" aria-label="下载文件">
          <s-icon icon="download" content="下载文件" type="primary" />
        </a>
        <s-flex v-if="fullscreen" align="center" gap="4">
          <button
            class="s-preview__action"
            type="button"
            :aria-label="fullscreenActive ? '退出全屏' : '全屏显示, ESC退出'"
            @click="fullscreenActive = !fullscreenActive"
          >
            <s-icon
              :icon="fullscreenActive ? 'scale-to-original' : 'full-screen'"
              :content="fullscreenActive ? '退出全屏' : '全屏显示, ESC退出'"
              type="primary"
            />
          </button>
          <component
            :is="isDirectOpen ? 'a' : 'button'"
            class="s-preview__action"
            :href="isDirectOpen ? src : undefined"
            :target="isDirectOpen ? '_blank' : undefined"
            :rel="isDirectOpen ? 'noopener noreferrer' : undefined"
            :type="isDirectOpen ? undefined : 'button'"
            aria-label="在新标签页打开"
            @click="openInNewTab"
          >
            <s-icon icon="top-right" content="在新标签页打开" type="primary" />
          </component>
        </s-flex>
      </s-flex>
    </template>
    <div ref="dialogPreviewRef" class="s-preview s-preview--dialog" :style="[dialogFrameStyle, style]">
      <button
        v-if="fullscreenActive"
        class="s-preview__action s-preview__exit-fullscreen"
        type="button"
        aria-label="退出全屏"
        @click="fullscreenActive = false"
      >
        <s-icon icon="scale-to-original" content="退出全屏" color="#fff" />
      </button>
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
        <template v-else-if="resolvedType === 'json'">
          <s-json
            v-if="jsonPreview.valid"
            class="s-preview__json"
            :model-value="jsonPreview.data"
            disabled
            :show-status="false"
            h="100%"
            :min-height="0"
          />
          <pre v-else class="s-preview__text">{{ content }}</pre>
        </template>
        <s-image
          v-else-if="resolvedType === 'image'"
          class="s-preview__image"
          :src="src"
          :alt="displayName"
          fit="contain"
          preview
          preview-teleported
          :download="false"
          w="100%"
          h="100%"
          @error="error = '图片加载失败，请下载后查看。'"
        />
        <div v-else-if="resolvedType === 'audio'" class="s-preview__media">
          <audio
            class="s-preview__audio"
            :src="src"
            controls
            preload="metadata"
            @error="error = '音频加载失败，请下载后查看。'"
          />
        </div>
        <div v-else-if="resolvedType === 'video'" class="s-preview__media">
          <video
            class="s-preview__video"
            :src="src"
            controls
            preload="metadata"
            playsinline
            @error="error = '视频加载失败，请下载后查看。'"
          />
        </div>
        <s-preview-word
          v-else-if="isOfficePreview"
          :src="src"
          :name="displayName"
          :type="officeType"
          :onlyoffice="onlyoffice"
          h="100%"
        />
        <s-preview-document v-else :src="src" :type="previewDocumentType" h="100%" :download="false">
          <template #fallback>当前环境无法在线预览，请下载文件后查看。</template>
        </s-preview-document>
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
      <template v-else-if="resolvedType === 'json'">
        <s-json
          v-if="jsonPreview.valid"
          class="s-preview__json"
          :model-value="jsonPreview.data"
          disabled
          :show-status="false"
          h="100%"
          :min-height="0"
        />
        <pre v-else class="s-preview__text">{{ content }}</pre>
      </template>
      <s-image
        v-else-if="resolvedType === 'image'"
        class="s-preview__image"
        :src="src"
        :alt="displayName"
        fit="contain"
        preview
        preview-teleported
        :download="false"
        w="100%"
        h="100%"
        @error="error = '图片加载失败，请下载后查看。'"
      />
      <div v-else-if="resolvedType === 'audio'" class="s-preview__media">
        <audio
          class="s-preview__audio"
          :src="src"
          controls
          preload="metadata"
          @error="error = '音频加载失败，请下载后查看。'"
        />
      </div>
      <div v-else-if="resolvedType === 'video'" class="s-preview__media">
        <video
          class="s-preview__video"
          :src="src"
          controls
          preload="metadata"
          playsinline
          @error="error = '视频加载失败，请下载后查看。'"
        />
      </div>
      <s-preview-word
        v-else-if="isOfficePreview"
        :src="src"
        :name="displayName"
        :type="officeType"
        :onlyoffice="onlyoffice"
        h="100%"
      />
      <s-preview-document v-else :src="src" :type="previewDocumentType" h="100%" :download="false">
        <template #fallback>当前环境无法在线预览，请下载文件后查看。</template>
      </s-preview-document>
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
.s-preview__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--el-border-radius-base);
  background: transparent;
  cursor: pointer;
  text-decoration: none;
}
.s-preview__action :deep(.s-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  line-height: 1;
}
.s-preview__action:hover,
.s-preview__action:focus-visible {
  background: var(--el-fill-color-light);
}
.s-preview__action:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 2px;
}
.s-preview__exit-fullscreen {
  position: fixed;
  top: 7px;
  right: 240px;
  z-index: 10;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--el-color-primary);
}
.s-preview__exit-fullscreen:hover,
.s-preview__exit-fullscreen:focus-visible {
  background: var(--el-color-primary-light-3);
}
.s-preview__exit-fullscreen:focus-visible {
  outline-color: #fff;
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
.s-preview__json {
  --el-disabled-bg-color: var(--el-bg-color);
  --el-disabled-border-color: var(--el-border-color);
}
.s-preview__image {
  display: block;
}
.s-preview__media {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 16px;
}
.s-preview__audio {
  width: 100%;
  max-width: 520px;
}
.s-preview__video {
  max-width: 100%;
  max-height: 100%;
}
</style>
