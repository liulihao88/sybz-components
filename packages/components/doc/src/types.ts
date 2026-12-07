export interface DocProps {
  /** DOCX 文件地址；也可以传入 file */
  src?: string
  /** 本地 DOCX 文件，优先于 src */
  file?: File
  /** 下载文件名，默认使用原文件名 */
  name?: string
  /** 是否允许修改现有文字片段，默认 true */
  editable?: boolean
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
}

export interface DocEmits {
  (event: 'ready' | 'change'): void
  (event: 'download', file: Blob): void
  (event: 'error', message: string): void
}

export interface DocParagraph {
  /** 段落在文档中的序号，与预览节点一一对应 */
  index: number
  /** 段落内的文字片段 */
  runs: string[]
  /** 段落全文，等于 runs 拼接 */
  text: string
}

export interface DocExposed {
  /** 触发浏览器下载当前文档，同时触发 download 事件 */
  download: () => Promise<void>
  /** 生成当前修改后的 DOCX Blob，不触发下载 */
  getBlob: () => Promise<Blob | undefined>
  /** 获取纯文本，段落之间用换行分隔 */
  getText: () => string
  /** 获取全部段落及文字片段，返回副本 */
  getParagraphs: () => DocParagraph[]
  /** 替换指定文字片段的文字，触发 change 并刷新预览；editable=false 时返回 false */
  setRunText: (paragraphIndex: number, runIndex: number, text: string) => boolean
  /** 打开本地 DOCX 选择框 */
  openFile: () => void
  /** 重新加载当前 src / file，放弃未保存的修改 */
  reload: () => Promise<void>
}
