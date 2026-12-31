export interface DocProps {
  /** Office 文件地址；Document Server 需要能访问到该地址 */
  src?: string
  /** 本地 Office 文件，优先于 src；需要配置 uploadUrl 才能上传 */
  file?: File
  /** 下载文件名，默认使用原文件名 */
  name?: string
  /** 是否允许编辑，默认 true */
  editable?: boolean
  /** 是否启用 OnlyOffice 插件，默认 false */
  plugins?: boolean
  /** 是否启用 OnlyOffice AI 工具，默认 false */
  ai?: boolean
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  /** OnlyOffice Document Server 地址，默认 http://localhost:38080 */
  documentServerUrl?: string
  /** 与 Document Server 的 JWT_SECRET 一致；不传 token 时用于浏览器端签发 */
  jwtSecret?: string
  /** 已签发的 JWT，传入后优先于 jwtSecret */
  token?: string
  /** 保存回调地址，必须能被 Document Server 访问；不传则只读展示 */
  callbackUrl?: string
  /** 本地文件上传地址，例如 http://localhost:3999/upload；file/openFile 需要 */
  uploadUrl?: string
  /** 下载代理地址，用于绕过 OnlyOffice 下载接口的跨域限制，例如 http://localhost:3999/proxy */
  proxyUrl?: string
  /** src 为 localhost 时替换成的主机名，默认 host.docker.internal */
  serverHost?: string
  /** 编辑器语言，默认 zh-CN */
  lang?: string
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
  /** 导出 DOCX 后提取纯文本 */
  getText: () => Promise<string>
  /** 打开本地 Office 文件选择框；需要配置 uploadUrl */
  openFile: () => void
  /** 重新加载当前 src / file，放弃未保存的修改 */
  reload: () => Promise<void>
}
