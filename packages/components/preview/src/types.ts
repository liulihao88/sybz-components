export type PreviewOfficeType = 'word' | 'excel' | 'ppt'
export type PreviewType =
  | 'auto'
  | 'txt'
  | 'csv'
  | 'tsv'
  | 'pdf'
  | 'md'
  | PreviewOfficeType
  | 'image'
  | 'audio'
  | 'video'
  | 'json'

export interface PreviewOnlyofficeConfig {
  /** OnlyOffice Document Server 地址，默认 http://localhost:38080 */
  documentServerUrl?: string
  /** 与 Document Server 的 JWT_SECRET 一致；不传 token 时用于浏览器端签发 */
  jwtSecret?: string
  /** 已签发的 JWT，传入后优先于 jwtSecret */
  token?: string
  /** src 为 localhost 时替换成的主机名，默认 host.docker.internal */
  serverHost?: string
  /** 编辑器语言，默认 zh-CN */
  lang?: string
  /** 是否启用 OnlyOffice 插件，默认 false */
  plugins?: boolean
  /** 是否启用 OnlyOffice AI 工具，默认 false */
  ai?: boolean
}

export interface PreviewProps {
  /** 文件地址 */
  src: string
  /** 文件名，也用于无扩展名地址的格式识别 */
  name?: string
  /** 弹窗标题，默认使用文件名 */
  title?: string
  /** 预览格式，默认 auto */
  type?: PreviewType
  /** 容器内或弹窗预览，默认 inline */
  mode?: 'inline' | 'dialog'
  /** 在弹窗标题栏显示下载按钮，默认 true；inline 模式不显示 */
  download?: boolean
  /** 在弹窗标题栏显示全屏按钮及新标签页入口，打开新标签页时立即关闭弹窗；默认 true，inline 模式不显示 */
  fullscreen?: boolean
  /** 禁用弹窗触发按钮，默认 false */
  disabled?: boolean
  /** 容器内及弹窗中的 Word / Excel / PPT 预览优先使用 OnlyOffice（只读），加载失败时回退；传 false 禁用，传对象配置 Document Server；默认 true */
  onlyoffice?: boolean | PreviewOnlyofficeConfig
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
}
