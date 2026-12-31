import type { PreviewOnlyofficeConfig, PreviewProps, PreviewType } from '../../components/preview/src/types'
import type { SybzDimensionProps, SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/preview/home.html | 查看文档}
 *
 * s-preview 文件预览组件，支持 TXT、CSV、TSV、JSON、PDF、图片、音频、视频、Word、Excel、PPT，以及基于 s-markdown 的 Markdown 预览；容器内及弹窗中的 Word、Excel、PPT 预览优先尝试只读 OnlyOffice，不可用时自动回退浏览器端预览（PPT 无法在浏览器端预览时显示无法预览提示）；OnlyOffice 插件与 AI 工具默认关闭，可通过 onlyoffice.plugins / onlyoffice.ai 开启；新标签页中的 Word / Excel 使用浏览器端预览，PPT 使用下载兜底，图片、音频、视频直接打开原文件，JSON 显示格式化文本；Markdown 弹窗和新标签页默认启用编辑器的仅预览视图，工具栏仍可切换原始代码；弹窗标题栏使用统一图标操作并提供悬停提示；打开新标签页时立即关闭原弹窗，并转发额外属性给 s-dialog。
 *
 * 先提示 sybz 自身属性。
 */
export type SPreviewComponent = {
  install: (app: import('vue').App) => void
  new <SPreview文档 = 'https://liulihao88.github.io/sybz-components/components/preview/home.html'>(): {
    $props: {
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
    } & SybzStyleProps &
      SybzDimensionProps<PreviewProps>
    $slots: {
      default?: () => any
      fallback?: () => any
    }
    open: () => void
    close: () => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/preview/home.html | 查看文档}
 */
declare const SPreview: SPreviewComponent
export default SPreview
