import type { DocEmits, DocExposed, DocProps } from '../../components/onlyoffice/src/types'
import type { SybzDimensionProps, SybzStyleProps } from '../component-props'

/**
 * s-onlyoffice 基于本地 OnlyOffice Document Server 的 Office 编辑组件，默认隐藏插件与 AI 工具，可通过 plugins / ai 属性开启；可通过实例方法下载、生成 Blob、读取文本。
 *
 * 先提示 sybz 自身属性。
 */
export type SOnlyofficeComponent = {
  install: (app: import('vue').App) => void
  new (): {
    $props: {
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
    } & SybzStyleProps &
      SybzDimensionProps<DocProps>
    download: DocExposed['download']
    getBlob: DocExposed['getBlob']
    getText: DocExposed['getText']
    openFile: DocExposed['openFile']
    reload: DocExposed['reload']
    $emit: DocEmits
  }
}

declare const SOnlyoffice: SOnlyofficeComponent
export default SOnlyoffice
