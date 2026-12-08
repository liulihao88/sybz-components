export interface DocProps {
  /** DOCX 文件地址；也可以传入 file */
  src?: string
  /** 本地 DOCX 文件，优先于 src */
  file?: File
  /** 下载文件名，默认使用原文件名 */
  name?: string
  /** 是否允许编辑，默认 true */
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

export interface DocExposed {
  /** 触发浏览器下载当前文档，同时触发 download 事件 */
  download: () => Promise<void>
  /** 导出当前编辑结果为 DOCX Blob，不触发下载 */
  getBlob: () => Promise<Blob | undefined>
  /** 获取当前文档的纯文本 */
  getText: () => string
  /** 打开本地 DOCX 选择框 */
  openFile: () => void
  /** 重新加载当前 src / file，放弃未保存的修改 */
  reload: () => Promise<void>
}
