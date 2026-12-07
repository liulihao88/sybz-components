<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { renderAsync } from 'docx-preview'
import JSZip from 'jszip'
import { processWidth } from '@sybz-components/utils'
import useSizeAliases from '@/hooks/useSizeAliases'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { DocEmits, DocExposed, DocProps } from './types'

interface Paragraph {
  index: number
  runs: string[]
}
interface ThemeFonts {
  majorLatin: string
  minorLatin: string
  majorEastAsia: string
  minorEastAsia: string
}
const wordNs = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
const drawingNs = 'http://schemas.openxmlformats.org/drawingml/2006/main'
const xmlNs = 'http://www.w3.org/XML/1998/namespace'
/** 中文字体缺失时的回退：衬线（宋体/仿宋/楷体）与无衬线（黑体/雅黑）分开，尽量贴近文档原字体 */
const CJK_SERIF_FALLBACK_FONTS = ['宋体', 'SimSun', 'Songti SC', 'Noto Serif CJK SC', 'serif']
const CJK_SANS_FALLBACK_FONTS = ['PingFang SC', 'Microsoft YaHei', 'Heiti SC', 'Noto Sans CJK SC', 'sans-serif']
const CJK_SANS_PATTERN =
  /黑体|SimHei|STHeiti|微软雅黑|Microsoft YaHei|雅黑|等线|DengXian|思源黑体|Source Han Sans|PingFang|Noto\s+Sans\s+(?:CJK\s+)?(?:SC|TC|JP|KR|CJK)/i

const emptyThemeFonts = (): ThemeFonts => ({
  majorLatin: '',
  minorLatin: '',
  majorEastAsia: '',
  minorEastAsia: '',
})

defineOptions({ name: 'SDoc' })
const props = withDefaults(defineProps<DocProps>(), { editable: true, width: '100%', height: '700px' })
const emit = defineEmits<DocEmits>()
const { style } = useStyleProps()
const sizeProps = useSizeAliases(props)
const frameStyle = computed(() => ({
  width: processWidth(sizeProps.value.width, true),
  height: processWidth(sizeProps.value.height, true),
}))
const previewRef = ref<HTMLElement>()
const fileInputRef = ref<HTMLInputElement>()
const localFile = ref<File>()
const paragraphs = ref<Paragraph[]>([])
const selectedIndex = ref<number>()
const selectedParagraph = computed(() => paragraphs.value.find((item) => item.index === selectedIndex.value))
const loading = ref(false)
const error = ref('')
const dirty = ref(false)
let zip: JSZip | undefined
let xml: XMLDocument | undefined
let textNodes: Element[][] = []
let filename = '文档.docx'
let themeFonts = emptyThemeFonts()
let loadVersion = 0
let renderVersion = 0
let renderTimer: ReturnType<typeof setTimeout> | undefined

async function fetchFile(src: string) {
  const response = await fetch(src)
  if (!response.ok) throw new Error(`文件加载失败（${response.status}）`)
  return response.arrayBuffer()
}

/** 读取主题中的中英文字体，用于补上 docx-preview 未处理的中文字体回退 */
async function readThemeFonts(archive: JSZip): Promise<ThemeFonts> {
  const result = emptyThemeFonts()
  const path = Object.keys(archive.files).find((name) => /^word\/theme\/[^/]+\.xml$/i.test(name))
  const part = path ? archive.file(path) : undefined
  if (!part) return result
  try {
    const doc = new DOMParser().parseFromString(await part.async('text'), 'application/xml')
    const readScheme = (tag: 'majorFont' | 'minorFont') => {
      const scheme = doc.getElementsByTagNameNS(drawingNs, tag)[0]
      if (!scheme) return { latin: '', eastAsia: '' }
      const latin = scheme.getElementsByTagNameNS(drawingNs, 'latin')[0]?.getAttribute('typeface')?.trim() || ''
      const eastAsia = scheme.getElementsByTagNameNS(drawingNs, 'ea')[0]?.getAttribute('typeface')?.trim() || ''
      const scriptFont = Array.from(scheme.getElementsByTagNameNS(drawingNs, 'font')).find(
        (font) => font.getAttribute('script') === 'Hans',
      )
      return { latin, eastAsia: eastAsia || scriptFont?.getAttribute('typeface')?.trim() || '' }
    }
    const major = readScheme('majorFont')
    const minor = readScheme('minorFont')
    result.majorLatin = major.latin
    result.minorLatin = minor.latin
    result.majorEastAsia = major.eastAsia
    result.minorEastAsia = minor.eastAsia
  } catch {
    // 主题解析失败不影响正文渲染
  }
  return result
}

const quoteFontName = (name: string) => (/[\s"']/.test(name) ? `"${name.replace(/"/g, '\\"')}"` : name)
const fontStack = (...names: (string | undefined)[]) => {
  const fonts: string[] = []
  names.forEach((name) => {
    const font = name?.trim()
    if (font && !fonts.includes(font)) fonts.push(font)
  })
  return fonts.map(quoteFontName).join(', ')
}

/**
 * docx-preview 只读取 asciiTheme，既不会读取 eastAsiaTheme，也不会生成 EastAsia 字体变量，
 * 主题字体里的中文会落到浏览器默认字体。这里在样式表和内联样式的 font-family 末尾补上
 * 中文字体回退：显式声明的字体仍排在最前面，只有本机缺失时才用到回退字体。
 */
const GENERIC_FONT_FAMILY_PATTERN = /,\s*(?:serif|sans-serif|monospace|cursive|fantasy|system-ui)\s*$/

function applyThemeFontFallback() {
  const container = previewRef.value
  if (!container) return
  const minorCjk = fontStack(themeFonts.minorEastAsia, ...CJK_SERIF_FALLBACK_FONTS)
  const majorCjk = fontStack(themeFonts.majorEastAsia, ...CJK_SERIF_FALLBACK_FONTS)
  const serifCjk = fontStack(...CJK_SERIF_FALLBACK_FONTS)
  const sansCjk = fontStack(...CJK_SANS_FALLBACK_FONTS)
  const serifFallback = (family: string) =>
    /仿宋|FangSong/i.test(family)
      ? fontStack('STFangsong', 'FangSong', '仿宋', ...CJK_SERIF_FALLBACK_FONTS)
      : /楷体|KaiTi/i.test(family)
        ? fontStack('STKaiti', 'KaiTi', '楷体', ...CJK_SERIF_FALLBACK_FONTS)
        : serifCjk
  const ensureCjkFont = (value: string) => {
    const family = value.trim()
    if (!family) return family
    const cjk = CJK_SANS_PATTERN.test(family)
      ? sansCjk
      : family.includes('--docx')
        ? family.includes('--docx-major')
          ? majorCjk
          : minorCjk
        : serifFallback(family)
    const generic = family.match(GENERIC_FONT_FAMILY_PATTERN)
    if (generic?.index !== undefined) return `${family.slice(0, generic.index)}, ${cjk}${generic[0]}`
    return `${family}, ${cjk}`
  }
  container
    .querySelectorAll<HTMLElement>('.docx[style*="font-family"], .docx [style*="font-family"]')
    .forEach((element) => {
      element.style.fontFamily = ensureCjkFont(element.style.fontFamily)
    })
  container.querySelectorAll('style').forEach((styleElement) => {
    const css = styleElement.textContent || ''
    // @font-face 的 font-family 只能有一个字体名，不能追加回退字体
    if (!css.includes('font-family') || css.includes('@font-face')) return
    styleElement.textContent = css.replace(/font-family\s*:\s*([^;}]+)/g, (whole, value: string) => {
      const next = ensureCjkFont(value)
      return next === value.trim() ? whole : `font-family: ${next}`
    })
  })
  // 没有任何字体声明的段落继承根节点；没有主题时用 Word 默认的 Calibri + 宋体
  const root = container.querySelector<HTMLElement>('.docx')
  if (root) {
    root.style.fontFamily = fontStack(
      themeFonts.minorLatin || 'Calibri',
      themeFonts.minorEastAsia,
      ...CJK_SERIF_FALLBACK_FONTS,
    )
  }
}

async function renderPreview() {
  const version = ++renderVersion
  if (!zip || !xml || !previewRef.value) return
  zip.file('word/document.xml', new XMLSerializer().serializeToString(xml))
  const bytes = await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE' })
  if (version !== renderVersion) return
  // experimental 才会按页面宽度计算制表位，目录的右对齐页码和点线引导符依赖它
  await renderAsync(bytes, previewRef.value, undefined, { experimental: true })
  if (version !== renderVersion) return
  applyThemeFontFallback()
  const nodes = previewRef.value.querySelectorAll<HTMLElement>('.docx-wrapper section.docx article p')
  const normalize = (value: string) => value.replace(/\s+/g, '').trim()
  let nextIndex = 0
  nodes.forEach((node) => {
    const renderedText = normalize(node.textContent || '')
    if (!renderedText) return
    const index = paragraphs.value.findIndex(
      (paragraph, candidate) => candidate >= nextIndex && normalize(paragraph.runs.join('')) === renderedText,
    )
    if (index < 0) return
    nextIndex = index + 1
    node.dataset.docIndex = String(index)
    node.contentEditable =
      props.editable && textNodes[index]?.length === 1 && paragraphs.value[index]?.runs[0]?.trim()
        ? 'plaintext-only'
        : 'false'
    const runs = paragraphs.value[index].runs
    const spans = Array.from(node.querySelectorAll<HTMLElement>(':scope > span'))
    if (
      props.editable &&
      runs.length > 1 &&
      spans.length === runs.length &&
      spans.every((span, run) => normalize(span.textContent || '') === normalize(runs[run]))
    ) {
      spans.forEach((span, run) => {
        span.dataset.docRun = String(run)
        span.contentEditable = 'plaintext-only'
      })
    }
    node.classList.toggle('s-doc__selected-paragraph', index === selectedIndex.value)
  })
  previewRef.value.querySelectorAll<HTMLElement>('.docx p').forEach(stripTrailingSpaces)
}

/**
 * Word / WPS 不渲染行尾空格（悬挂在行末之外），浏览器会正常渲染，
 * 导致签署栏等以空格 + 下划线留白的段落多出下划线或换行。
 * 这里移除段落末尾的纯空白片段，仅为显示处理，不改动 XML 内容和导出结果。
 */
function stripTrailingSpaces(paragraph: HTMLElement) {
  const isBlank = (value: string | null) => !value || !/[^ \u3000]/.test(value)
  if (isBlank(paragraph.textContent)) return
  let node = paragraph.lastChild
  while (node) {
    const previous = node.previousSibling
    if (node.nodeType === Node.TEXT_NODE) {
      if (!isBlank(node.textContent)) return
      paragraph.removeChild(node)
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as HTMLElement
      if (element.tagName !== 'SPAN' || !isBlank(element.textContent)) return
      paragraph.removeChild(element)
    } else {
      return
    }
    node = previous
  }
}

async function load() {
  const version = ++loadVersion
  ++renderVersion
  if (renderTimer) clearTimeout(renderTimer)
  zip = undefined
  xml = undefined
  textNodes = []
  themeFonts = emptyThemeFonts()
  paragraphs.value = []
  selectedIndex.value = undefined
  dirty.value = false
  error.value = ''
  const input = localFile.value || props.file
  if (!input && !props.src) return
  loading.value = true
  try {
    const bytes = input ? await input.arrayBuffer() : await fetchFile(props.src!)
    const archive = await JSZip.loadAsync(bytes)
    themeFonts = await readThemeFonts(archive)
    const part = archive.file('word/document.xml')
    if (!part) throw new Error('文件不是有效的 DOCX。')
    const documentXml = new DOMParser().parseFromString(await part.async('text'), 'application/xml')
    if (documentXml.querySelector('parsererror')) throw new Error('DOCX 正文解析失败。')
    if (version !== loadVersion) return
    filename = input?.name || decodeURIComponent(props.src!.split('?')[0].split('/').pop() || '文档.docx')
    zip = archive
    xml = documentXml
    textNodes = Array.from(xml.getElementsByTagNameNS(wordNs, 'p')).map((node) =>
      Array.from(node.getElementsByTagNameNS(wordNs, 't')),
    )
    paragraphs.value = textNodes.map((runs, index) => ({ index, runs: runs.map((node) => node.textContent || '') }))
    selectedIndex.value = paragraphs.value.find((item) => item.runs.length)?.index
    await nextTick()
    await renderPreview()
    if (version === loadVersion) emit('ready')
  } catch (caught) {
    if (version !== loadVersion) return
    error.value = caught instanceof Error ? caught.message : 'DOCX 加载失败'
    emit('error', error.value)
  } finally {
    if (version === loadVersion) loading.value = false
  }
}

function selectParagraph(index: number) {
  selectedIndex.value = index
  previewRef.value
    ?.querySelectorAll('.s-doc__selected-paragraph')
    .forEach((node) => node.classList.remove('s-doc__selected-paragraph'))
  previewRef.value?.querySelector(`[data-doc-index="${index}"]`)?.classList.add('s-doc__selected-paragraph')
}

function onPreviewClick(event: MouseEvent) {
  const node = (event.target as HTMLElement).closest<HTMLElement>('[data-doc-index]')
  if (node) selectParagraph(Number(node.dataset.docIndex))
}

function onPreviewInput(event: Event) {
  const target = event.target as HTMLElement
  const node = target.closest<HTMLElement>('[data-doc-index]')
  if (!node) return
  const index = Number(node.dataset.docIndex)
  const run = target.closest<HTMLElement>('[data-doc-run]')
  if (run?.contentEditable === 'plaintext-only') {
    updateRun(index, Number(run.dataset.docRun), run.textContent || '', false)
  } else if (node.contentEditable === 'plaintext-only') {
    updateRun(index, 0, node.textContent || '', false)
  }
}

function onPreviewKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && (event.target as HTMLElement).closest('[contenteditable="plaintext-only"]')) {
    event.preventDefault()
  }
}

function schedulePreview() {
  if (renderTimer) clearTimeout(renderTimer)
  renderTimer = setTimeout(() => {
    void renderPreview().catch((caught) => {
      error.value = caught instanceof Error ? caught.message : 'DOCX 预览更新失败'
      emit('error', error.value)
    })
  }, 400)
}

/** 写入指定文字片段；editable=false 时不修改，返回 false */
function applyRunText(index: number, runIndex: number, value: string, refreshPreview = true) {
  if (!props.editable) return false
  const node = textNodes[index]?.[runIndex]
  const paragraph = paragraphs.value[index]
  if (!node || !paragraph || paragraph.runs[runIndex] === undefined) return false
  if (paragraph.runs[runIndex] !== value) {
    node.textContent = value
    node.setAttributeNS(xmlNs, 'xml:space', 'preserve')
    paragraph.runs[runIndex] = value
    dirty.value = true
    emit('change')
    if (refreshPreview) schedulePreview()
  }
  return true
}

function updateRun(index: number, runIndex: number, value: string, refreshPreview = true) {
  applyRunText(index, runIndex, value, refreshPreview)
}

/** 生成当前修改后的 DOCX Blob */
async function buildBlob() {
  if (!zip || !xml) return
  if (renderTimer) clearTimeout(renderTimer)
  zip.file('word/document.xml', new XMLSerializer().serializeToString(xml))
  return zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  })
}

async function download() {
  const blob = await buildBlob()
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

/** 纯文本，段落之间用换行分隔 */
function getText() {
  return paragraphs.value.map((paragraph) => paragraph.runs.join('')).join('\n')
}

/** 段落与文字片段副本 */
function getParagraphs() {
  return paragraphs.value.map(({ index, runs }) => ({ index, runs: [...runs], text: runs.join('') }))
}

function setRunText(paragraphIndex: number, runIndex: number, text: string) {
  return applyRunText(paragraphIndex, runIndex, text)
}

function openFile() {
  if (!fileInputRef.value) return
  // 清空 value，保证重复选择同一个文件也能触发 change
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

defineExpose<DocExposed>({
  download,
  getBlob: buildBlob,
  getText,
  getParagraphs,
  setRunText,
  openFile,
  reload,
})
watch([() => props.src, () => props.file, localFile], load)
onMounted(load)
onBeforeUnmount(() => {
  ++loadVersion
  ++renderVersion
  if (renderTimer) clearTimeout(renderTimer)
})
</script>

<template>
  <s-flex class="s-doc" direction="column" :style="[frameStyle, style]">
    <s-flex class="s-doc__toolbar" align="center" gap="8">
      <s-button size="small" @click="openFile">打开本地 DOCX</s-button>
      <s-button size="small" type="primary" :disabled="!zip" @click="download">下载 DOCX</s-button>
      <span v-if="editable && paragraphs.length" class="s-doc__hint">点击页面文字直接编辑；复杂段落可在右侧修改</span>
      <span v-if="dirty" class="s-doc__changed">已修改</span>
      <span v-if="loading">正在加载…</span>
    </s-flex>
    <input ref="fileInputRef" class="s-doc__file-input" type="file" accept=".docx" @change="onFileChange" />
    <div v-if="error" class="s-doc__message" role="alert">{{ error }}</div>
    <s-flex v-else class="s-doc__workspace" gap="12">
      <div class="s-doc__preview" @click="onPreviewClick" @input="onPreviewInput" @keydown="onPreviewKeydown">
        <div ref="previewRef" />
      </div>
      <div v-if="editable" class="s-doc__sidebar">
        <div class="s-doc__sidebar-title">段落文字</div>
        <div class="s-doc__paragraphs">
          <button
            v-for="paragraph in paragraphs.filter((item) => item.runs.length)"
            :key="paragraph.index"
            type="button"
            class="s-doc__paragraph-button"
            :class="{ 'is-active': paragraph.index === selectedIndex }"
            @click="selectParagraph(paragraph.index)"
          >
            {{ paragraph.index + 1 }}. {{ paragraph.runs.join('').slice(0, 32) }}
          </button>
        </div>
        <div v-if="selectedParagraph" class="s-doc__runs">
          <div v-for="(run, index) in selectedParagraph.runs" :key="index">
            <div class="s-doc__run-title">文字片段 {{ index + 1 }}</div>
            <s-input
              :model-value="run"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 6 }"
              @update:model-value="(value: string) => updateRun(selectedParagraph!.index, index, value)"
            />
          </div>
        </div>
      </div>
    </s-flex>
  </s-flex>
</template>

<style scoped>
.s-doc {
  min-height: 280px;
  overflow: hidden;
}
.s-doc__toolbar {
  flex: 0 0 auto;
  padding: 8px;
  border-bottom: 1px solid var(--el-border-color-light);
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
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}
.s-doc__preview {
  flex: 1 1 auto;
  min-width: 0;
  overflow: auto;
  background: var(--el-fill-color-light);
}
.s-doc__preview :deep(.docx-wrapper) {
  padding: 0;
  background: transparent;
}
/* 文档单元格的边框、内边距和底纹是内联样式，这里只清掉宿主全局表格样式（如文档站斑马纹、display:block） */
.s-doc__preview :deep(.docx table) {
  display: table;
  margin: 0;
  overflow: visible;
}
.s-doc__preview :deep(.docx tr) {
  background-color: transparent;
  border-top: 0;
}
.s-doc__preview :deep(.s-doc__selected-paragraph) {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 2px;
}
.s-doc__preview :deep([contenteditable='plaintext-only']) {
  cursor: text;
}
.s-doc__preview :deep([contenteditable='plaintext-only']:hover) {
  outline: 1px dashed var(--el-color-primary-light-5);
}
.s-doc__sidebar {
  display: flex;
  flex: 0 0 280px;
  flex-direction: column;
  min-height: 0;
  border-left: 1px solid var(--el-border-color-light);
}
.s-doc__sidebar-title {
  padding: 10px;
  font-weight: 600;
}
.s-doc__paragraphs {
  flex: 1 1 auto;
  overflow: auto;
}
.s-doc__paragraph-button {
  display: block;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  background: transparent;
  color: var(--el-text-color-regular);
  text-align: left;
  cursor: pointer;
}
.s-doc__paragraph-button:hover,
.s-doc__paragraph-button.is-active {
  background: var(--el-color-primary-light-9);
}
.s-doc__runs {
  max-height: 38%;
  padding: 10px;
  overflow: auto;
  border-top: 1px solid var(--el-border-color-light);
}
.s-doc__runs > div + div {
  margin-top: 8px;
}
.s-doc__run-title {
  margin-bottom: 4px;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
</style>
