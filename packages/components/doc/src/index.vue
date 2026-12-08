<template>
  <div class="s-doc" :style="[frameStyle, style]">
    <div class="s-doc__toolbar">
      <s-button size="small" @click="openFile">打开本地 DOCX</s-button>
      <s-button size="small" type="primary" :disabled="!ready" @click="download">下载 DOCX</s-button>
      <span v-if="editable && ready" class="s-doc__hint">选中文字后用下方工具栏设置格式</span>
      <span v-if="dirty" class="s-doc__changed">已修改</span>
      <span v-if="loading">正在加载…</span>
    </div>
    <div v-if="editable && ready" class="s-doc__format-toolbar">
      <button type="button" class="s-doc__format-btn" title="撤销" :disabled="!rangeStyle.undo" @click="undo">↶</button>
      <button type="button" class="s-doc__format-btn" title="重做" :disabled="!rangeStyle.redo" @click="redo">↷</button>
      <span class="s-doc__format-divider" />
      <el-select
        v-model="currentFont"
        class="s-doc__format-font"
        size="small"
        placeholder="字体"
        @change="(value: string) => value && setFont(value)"
      >
        <el-option v-for="font in fontOptions" :key="font" :label="font" :value="font" />
      </el-select>
      <el-select
        v-model="currentSize"
        class="s-doc__format-size"
        size="small"
        placeholder="字号"
        @change="(value: number) => value && setSize(Number(value))"
      >
        <el-option v-for="size in sizeOptions" :key="size" :label="`${size}pt`" :value="size" />
      </el-select>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.bold }"
        title="加粗"
        @mousedown.prevent
        @click="toggleBold"
      >
        <b>B</b>
      </button>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.italic }"
        title="斜体"
        @mousedown.prevent
        @click="toggleItalic"
      >
        <i>I</i>
      </button>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.underline }"
        title="下划线"
        @mousedown.prevent
        @click="toggleUnderline"
      >
        <u>U</u>
      </button>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.strikeout }"
        title="删除线"
        @mousedown.prevent
        @click="toggleStrikeout"
      >
        <s>S</s>
      </button>
      <el-color-picker
        v-model="currentColor"
        size="small"
        title="文字颜色"
        :predefine="COLOR_PRESETS"
        @change="(value: string | null) => applyColor(value)"
      />
      <span class="s-doc__format-divider" />
      <button
        v-for="item in ALIGN_OPTIONS"
        :key="item.value"
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.rowFlex === item.value }"
        :title="item.label"
        @mousedown.prevent
        @click="align(item.value)"
      >
        {{ item.text }}
      </button>
      <el-select
        v-model="currentTitle"
        class="s-doc__format-title"
        size="small"
        placeholder="段落样式"
        @change="(value: string) => setTitle(value)"
      >
        <el-option v-for="item in TITLE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.listType === 'ul' }"
        title="项目符号"
        @mousedown.prevent
        @click="toggleList('ul')"
      >
        •
      </button>
      <button
        type="button"
        class="s-doc__format-btn"
        :class="{ 'is-active': rangeStyle.listType === 'ol' }"
        title="编号"
        @mousedown.prevent
        @click="toggleList('ol')"
      >
        1.
      </button>
      <button type="button" class="s-doc__format-btn" title="插入 3×3 表格" @mousedown.prevent @click="insertTable">
        ▦
      </button>
      <button type="button" class="s-doc__format-btn" title="打印" @mousedown.prevent @click="printDoc">打印</button>
    </div>
    <div v-if="error" class="s-doc__message" role="alert">{{ error }}</div>
    <div v-show="!error" class="s-doc__workspace">
      <div ref="editorRef" class="s-doc__editor" />
      <div v-if="catalog.length" class="s-doc__sidebar">
        <div class="s-doc__tabs">
          <span class="s-doc__tab is-active">目录</span>
        </div>
        <div class="s-doc__catalog">
          <div
            v-for="row in catalogRows"
            :key="row.item.id"
            class="s-doc__catalog-item"
            :class="{ 'is-active': row.item.id === activeCatalogId }"
            :style="{ paddingLeft: `${10 + (row.depth - 1) * 16}px` }"
            :title="row.item.name"
            role="button"
            tabindex="0"
            @click="goToCatalog(row.item)"
            @keydown.enter="goToCatalog(row.item)"
          >
            <span
              v-if="row.item.subCatalog.length"
              class="s-doc__caret"
              :class="{ 'is-open': !collapsedCatalog.has(row.item.id) }"
              :aria-label="collapsedCatalog.has(row.item.id) ? '展开' : '收起'"
              @click.stop="toggleCatalog(row.item.id)"
            />
            <span v-else class="s-doc__caret s-doc__caret--empty" />
            <span class="s-doc__catalog-text">{{ row.item.name }}</span>
          </div>
        </div>
      </div>
    </div>
    <input ref="fileInputRef" class="s-doc__file-input" type="file" accept=".docx" @change="onFileChange" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { processWidth } from '@sybz-components/utils'
import useSizeAliases from '@/hooks/useSizeAliases'
import { useStyleProps } from '@/hooks/useStyleProps'
import type Editor from '@hufe921/canvas-editor'
import type {
  EditorMode,
  ICatalogItem,
  IElement,
  IRangeStyle,
  ListType,
  PageMode,
  RowFlex,
  TitleLevel,
} from '@hufe921/canvas-editor'
import type { DocEmits, DocExposed, DocProps } from './types'

defineOptions({ name: 'SDoc' })

const props = withDefaults(defineProps<DocProps>(), {
  src: '',
  file: undefined,
  name: '',
  editable: true,
  width: '100%',
  height: '700px',
})
const emit = defineEmits<DocEmits>()
const { style } = useStyleProps()
const sizeProps = useSizeAliases(props)
const frameStyle = computed(() => ({
  width: processWidth(sizeProps.value.width, true),
  height: processWidth(sizeProps.value.height, true),
}))
const editorRef = ref<HTMLDivElement>()
const fileInputRef = ref<HTMLInputElement>()
const localFile = ref<File>()
const loading = ref(false)
const ready = ref(false)
const dirty = ref(false)
const error = ref('')
const rangeStyle = ref<Partial<IRangeStyle>>({})
const currentFont = ref('')
const currentSize = ref<number>()
const currentColor = ref('')
const currentTitle = ref('')
const catalog = ref<ICatalogItem[]>([])
const collapsedCatalog = ref<Set<string>>(new Set())
const activeCatalogId = ref('')
const catalogRows = computed(() => {
  const rows: Array<{ item: ICatalogItem; depth: number }> = []
  const walk = (items: ICatalogItem[], depth: number) => {
    items.forEach((item) => {
      rows.push({ item, depth })
      if (!collapsedCatalog.value.has(item.id)) walk(item.subCatalog, depth + 1)
    })
  }
  walk(catalog.value, 1)
  return rows
})

let editor: Editor | undefined
let filename = '文档.docx'
let loadVersion = 0
let importing = false
let suppressChangeUntil = 0
let catalogTimer: ReturnType<typeof setTimeout> | undefined

const FONT_OPTIONS = [
  '宋体',
  '仿宋_GB2312',
  '仿宋',
  '楷体',
  '黑体',
  '微软雅黑',
  'Arial',
  'Times New Roman',
  'Courier New',
]
const SIZE_OPTIONS = [9, 10.5, 11, 12, 14, 16, 18, 22, 24, 28, 32, 36, 48]
const COLOR_PRESETS = [
  '#000000',
  '#FF0000',
  '#FF7F00',
  '#FFFF00',
  '#00B050',
  '#00B0F0',
  '#0070C0',
  '#7030A0',
  '#808080',
]
const ALIGN_OPTIONS = [
  { value: 'left', label: '左对齐', text: '左' },
  { value: 'center', label: '居中', text: '中' },
  { value: 'right', label: '右对齐', text: '右' },
  { value: 'justify', label: '两端对齐', text: '两端' },
] as const
const TITLE_OPTIONS = [
  { label: '正文', value: '' },
  { label: '标题 1', value: 'first' },
  { label: '标题 2', value: 'second' },
  { label: '标题 3', value: 'third' },
  { label: '标题 4', value: 'fourth' },
]
const fontOptions = computed(() => Array.from(new Set([...FONT_OPTIONS, currentFont.value].filter(Boolean))))
const sizeOptions = computed(() =>
  Array.from(
    new Set([...SIZE_OPTIONS, currentSize.value].filter((size): size is number => typeof size === 'number')),
  ).sort((a, b) => a - b),
)

function toHex(color: string | null) {
  if (!color) return ''
  if (color.startsWith('#')) return color
  const match = color.match(/rgba?\(([^)]+)\)/)
  if (!match) return color
  const [r, g, b] = match[1].split(',').map((value) => Number(value.trim()))
  return `#${[r, g, b].map((value) => Math.max(0, Math.min(255, value)).toString(16).padStart(2, '0')).join('')}`
}

function syncRangeStyle(value: IRangeStyle) {
  rangeStyle.value = value
  currentFont.value = value.font || ''
  currentSize.value = value.size || undefined
  currentColor.value = toHex(value.color)
  currentTitle.value = value.level || ''
}

async function refreshCatalog() {
  if (!editor) {
    catalog.value = []
    return
  }
  try {
    const result = await editor.command.getCatalog()
    catalog.value = result || []
  } catch {
    catalog.value = []
  }
}

function scheduleCatalogRefresh() {
  if (catalogTimer) clearTimeout(catalogTimer)
  catalogTimer = setTimeout(() => {
    void refreshCatalog()
  }, 600)
}

function toggleCatalog(id: string) {
  const next = new Set(collapsedCatalog.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  collapsedCatalog.value = next
}

function goToCatalog(item: ICatalogItem) {
  activeCatalogId.value = item.id
  editor?.command.executeLocationCatalog(item.id)
  editor?.command.executeFocus()
}

async function fetchFile(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`文件加载失败（${response.status}）`)
  return response.arrayBuffer()
}

async function load() {
  if (!editor) return
  const version = ++loadVersion
  const input = localFile.value || props.file
  if (!input && !props.src) return
  loading.value = true
  error.value = ''
  ready.value = false
  catalog.value = []
  collapsedCatalog.value = new Set()
  activeCatalogId.value = ''
  try {
    const bytes = input ? await input.arrayBuffer() : await fetchFile(props.src!)
    if (version !== loadVersion) return
    importing = true
    await editor.command.executeImportDocx({ arrayBuffer: bytes })
    importing = false
    if (version !== loadVersion) return
    normalizeImportedRows()
    filename = input?.name || decodeURIComponent(props.src!.split('?')[0].split('/').pop() || '文档.docx')
    suppressChangeUntil = Date.now() + 300
    dirty.value = false
    ready.value = true
    await nextTick()
    await refreshCatalog()
    emit('ready')
  } catch (caught) {
    importing = false
    if (version !== loadVersion) return
    error.value = caught instanceof Error ? caught.message : 'DOCX 加载失败'
    emit('error', error.value)
  } finally {
    if (version === loadVersion) loading.value = false
  }
}

async function getBlob() {
  if (!editor || !ready.value) return
  return editor.command.executeExportDocx({ fileName: props.name || filename })
}

async function download() {
  const blob = await getBlob()
  if (!blob) return
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = props.name || filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
  emit('download', blob)
}

/** 由编辑器导出的 HTML 提取纯文本 */
function getText() {
  if (!editor) return ''
  const container = document.createElement('div')
  container.innerHTML = editor.command.getText().main
  return container.innerText || container.textContent || ''
}

function openFile() {
  if (!fileInputRef.value) return
  fileInputRef.value.value = ''
  fileInputRef.value.click()
}

function onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (file) localFile.value = file
}

async function reload() {
  await load()
}

function undo() {
  editor?.command.executeUndo()
}

function redo() {
  editor?.command.executeRedo()
}

function setFont(font: string) {
  editor?.command.executeFont(font)
}

function setSize(size: number) {
  editor?.command.executeSize(size)
}

function toggleBold() {
  editor?.command.executeBold()
}

function toggleItalic() {
  editor?.command.executeItalic()
}

function toggleUnderline() {
  editor?.command.executeUnderline()
}

function toggleStrikeout() {
  editor?.command.executeStrikeout()
}

function applyColor(color: string | null) {
  editor?.command.executeColor(color)
}

function align(value: string) {
  editor?.command.executeRowFlex(value as RowFlex)
}

function setTitle(value: string) {
  editor?.command.executeTitle((value || null) as TitleLevel | null)
}

function toggleList(type: 'ul' | 'ol') {
  const next = rangeStyle.value.listType === type ? null : (type as ListType)
  editor?.command.executeList(next)
}

function insertTable() {
  editor?.command.executeInsertTable(3, 3)
}

function printDoc() {
  void editor?.command.executePrint()
}

/**
 * canvas-editor 里换行元素的 rowFlex 会影响下一行的对齐（标题居中会把「致：」带成居中）。
 * 导入后把行尾换行拆成独立元素，并让换行的 rowFlex 跟随下一段，保证每段按自己的对齐渲染。
 */
function normalizeImportedRows() {
  if (!editor) return
  const data = editor.command.getValue().data
  const main: IElement[] = []
  data.main.forEach((element, index) => {
    const value = element.value || ''
    const match = value.match(/\n+$/)
    if (!match) {
      main.push(element)
      return
    }
    const text = value.slice(0, value.length - match[0].length)
    if (text) main.push({ ...element, value: text })
    const nextFlex = data.main[index + 1]?.rowFlex || element.rowFlex
    for (let count = 0; count < match[0].length; count++) {
      main.push({ ...element, value: '\n', rowFlex: nextFlex })
    }
  })
  importing = true
  editor.command.executeSetValue({ main, header: data.header, footer: data.footer })
  importing = false
}

onMounted(async () => {
  try {
    const [editorModule, pluginModule] = await Promise.all([
      import('@hufe921/canvas-editor'),
      import('@hufe921/canvas-editor-plugin-docx'),
    ])
    await nextTick()
    if (!editorRef.value) return
    editor = new editorModule.default(
      editorRef.value,
      { main: [] },
      {
        mode: (props.editable ? 'edit' : 'readonly') as EditorMode,
        pageMode: 'paging' as PageMode,
        defaultFont: '宋体',
        defaultSize: 12,
      },
    )
    editor.use(pluginModule.default)
    editor.listener.contentChange = () => {
      if (importing || Date.now() < suppressChangeUntil) return
      dirty.value = true
      emit('change')
      scheduleCatalogRefresh()
    }
    editor.listener.rangeStyleChange = (value) => syncRangeStyle(value)
    await load()
  } catch (caught) {
    error.value = caught instanceof Error ? caught.message : '编辑器初始化失败'
    emit('error', error.value)
  }
})

watch([() => props.src, () => props.file, localFile], () => {
  if (editor) void load()
})

watch(
  () => props.editable,
  (value) => {
    editor?.command.executeMode((value ? 'edit' : 'readonly') as EditorMode)
  },
)

onBeforeUnmount(() => {
  ++loadVersion
  if (catalogTimer) clearTimeout(catalogTimer)
  editor?.destroy()
  editor = undefined
})

defineExpose<DocExposed>({ download, getBlob, getText, openFile, reload })
</script>

<style scoped>
.s-doc {
  display: flex;
  flex-direction: column;
  min-height: 280px;
  overflow: hidden;
}
.s-doc__toolbar {
  flex: 0 0 auto;
  padding: 8px;
  border-bottom: 1px solid var(--el-border-color-light);
}
.s-doc__format-toolbar {
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  padding: 6px 8px;
  border-bottom: 1px solid var(--el-border-color-light);
}
.s-doc__format-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 6px;
  color: var(--el-text-color-regular);
  font-size: 13px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  cursor: pointer;
}
.s-doc__format-btn:hover {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary-light-5);
}
.s-doc__format-btn.is-active {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  border-color: var(--el-color-primary-light-5);
}
.s-doc__format-btn:disabled {
  color: var(--el-text-color-disabled);
  cursor: not-allowed;
}
.s-doc__format-divider {
  width: 1px;
  height: 18px;
  background: var(--el-border-color-light);
}
.s-doc__format-font {
  width: 110px;
}
.s-doc__format-size {
  width: 82px;
}
.s-doc__format-title {
  width: 96px;
}
.s-doc__file-input {
  display: none;
}
.s-doc__changed {
  color: var(--el-color-warning);
}
.s-doc__hint {
  color: var(--el-text-color-secondary);
  font-size: 12px;
}
.s-doc__message {
  padding: 24px;
  color: var(--el-color-danger);
}
.s-doc__workspace {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}
.s-doc__editor {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  background: var(--el-fill-color-light);
}
.s-doc__sidebar {
  display: flex;
  flex: 0 0 260px;
  flex-direction: column;
  min-height: 0;
  background: var(--el-bg-color-page);
  border-left: 1px solid var(--el-border-color-light);
}
.s-doc__tabs {
  display: flex;
  flex: 0 0 auto;
  padding: 0 12px;
  background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light);
}
.s-doc__tab {
  padding: 10px 2px 8px;
  color: var(--el-text-color-regular);
  font-size: 14px;
  line-height: 20px;
}
.s-doc__tab.is-active {
  color: var(--el-color-primary);
  font-weight: 600;
  box-shadow: inset 0 -2px 0 var(--el-color-primary);
}
.s-doc__catalog {
  flex: 1 1 auto;
  min-height: 0;
  padding: 6px 0;
  overflow: auto;
}
.s-doc__catalog-item {
  display: flex;
  gap: 2px;
  align-items: center;
  min-height: 28px;
  margin: 0 6px;
  padding-right: 8px;
  color: var(--el-text-color-regular);
  font-size: 13px;
  line-height: 20px;
  border-radius: 6px;
  cursor: pointer;
  outline: none;
  user-select: none;
}
.s-doc__catalog-item:hover,
.s-doc__catalog-item:focus-visible {
  background: var(--el-fill-color);
}
.s-doc__catalog-item.is-active {
  color: var(--el-text-color-primary);
  background: var(--el-fill-color-dark);
}
.s-doc__catalog-text {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.s-doc__caret {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  transition: transform 0.15s ease;
}
.s-doc__caret::before {
  content: '';
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 5px solid currentColor;
}
.s-doc__caret.is-open {
  transform: rotate(90deg);
}
.s-doc__caret--empty {
  cursor: default;
}
.s-doc__caret--empty::before {
  visibility: hidden;
}
</style>
