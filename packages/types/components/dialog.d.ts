import { ElDialog } from 'element-plus'
import type { ElDrawer } from 'element-plus'
import type {
  SDialogEmits,
  SDialogMode,
  SDialogSelfProps,
  SDialogSize,
  SDialogTheme,
  SDialogVariant,
  SybzRecord,
} from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElDialogInstance = InstanceType<typeof ElDialog>
type ElDrawerInstance = InstanceType<typeof ElDrawer>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
 *
 * s-dialog 弹框组件，headerActions 默认 false，启用后在关闭按钮左侧平铺最小化和全屏按钮，可原位最小化（保留遮罩与正文状态）或切换全屏；支持 Element Plus Dialog/Drawer 属性；title、append、subTitle、extra、footerLeft 统一支持 HTML / 已注册组件标签，dangerouslyUseHTMLString 默认 true，设为 false 显示纯文本，append / sub-title / extra / footerLeft 插槽优先，header 可替换整个标题区；extra 位于标题栏右侧、关闭 / 窗口操作按钮左侧，footerLeft 位于底部左侧并保留默认取消 / 确认按钮；size 支持 mini / small / default / large，控制标题栏、正文和底部间距及按钮尺寸，mini 的底部按钮默认使用 small；关闭时默认销毁内容（destroyOnClose 默认 true）；并支持 append、height、bodyStyle、loading、maximizeHeight 和 headerGradient（主题色渐变标题栏）等扩展属性；移动端顶部间距收紧、面板接近全屏宽并禁用拖拽。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Dialog/Drawer 的公开属性。
 */
export type SDialogPublicProps = SDialogSelfProps &
  Omit<ElDialogInstance['$props'], keyof SDialogSelfProps> &
  Omit<ElDrawerInstance['$props'], keyof SDialogSelfProps | keyof ElDialogInstance['$props']>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
 */
export type SDialogComponent = {
  install: (app: import('vue').App) => void
  new <SDialog文档 = 'https://liulihao88.github.io/sybz-components/components/dialog/home.html'>(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 标题栏更多操作，支持原位最小化 / 全屏；默认 false，仅 dialog 模式 */
      headerActions?: boolean
      mode?: SDialogMode
      variant?: SDialogVariant
      target?: string
      title?: string
      subTitle?: string
      /** 主标题追加内容，支持 HTML / 组件标签，默认空字符串；append 插槽优先 */
      append?: string
      /** 标题栏右侧额外内容，位于关闭 / 窗口操作按钮左侧；支持 HTML / 组件标签，默认空字符串；extra 插槽优先 */
      extra?: string
      /** 尺寸：mini / small / default / large，默认 default；mini 的底部按钮默认使用 small。drawer 模式下传其他宽度值按抽屉宽度处理 */
      size?: SDialogSize | (string & {}) | number
      /** 绑定取消按钮的方法；支持 Promise / thenable，执行期间取消按钮自动 loading */
      cancel?: (...args: any[]) => any
      cancelText?: string
      confirmText?: string
      showFooter?: boolean
      /** 底部左侧内容，保留默认取消 / 确认按钮；支持 HTML / 组件标签，默认空字符串；footerLeft 插槽优先 */
      footerLeft?: string
      showCancel?: boolean
      showConfirm?: boolean
      /** 关闭 Dialog 时销毁其中的内容；默认 true */
      destroyOnClose?: boolean
      confirmAttrs?: SybzRecord
      cancelAttrs?: SybzRecord
      enableConfirm?: boolean
      /** 绑定确认按钮的方法；支持 Promise / thenable，执行期间确认按钮自动 loading */
      confirm?: (...args: any[]) => any
      /** 是否在内容区域显示加载状态 */
      loading?: boolean
      /** 弹窗或抽屉内容区样式；例如 { padding: 0 } */
      bodyStyle?: import('vue').CSSProperties
      fillSlot?: boolean
      maximizeHeight?: boolean
      hideHeaderIcon?: boolean
      /** 是否使用主题色渐变标题栏；默认 false（白色） */
      headerGradient?: boolean
    } & Omit<
      ElDialogInstance['$props'],
      | 'dangerouslyUseHTMLString'
      | 'headerActions'
      | 'mode'
      | 'variant'
      | 'target'
      | 'title'
      | 'subTitle'
      | 'append'
      | 'extra'
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'theme'
      | 'size'
      | 'cancel'
      | 'cancelText'
      | 'confirmText'
      | 'showFooter'
      | 'footerLeft'
      | 'showCancel'
      | 'showConfirm'
      | 'destroyOnClose'
      | 'confirmAttrs'
      | 'cancelAttrs'
      | 'enableConfirm'
      | 'confirm'
      | 'loading'
      | 'bodyStyle'
      | 'fillSlot'
      | 'maximizeHeight'
      | 'hideHeaderIcon'
      | 'headerGradient'
    > &
      Omit<
        ElDrawerInstance['$props'],
        | 'dangerouslyUseHTMLString'
        | 'headerActions'
        | 'mode'
        | 'variant'
        | 'target'
        | 'title'
        | 'subTitle'
        | 'append'
        | 'extra'
        | 'width'
        | 'w'
        | 'height'
        | 'h'
        | 'theme'
        | 'size'
        | 'cancel'
        | 'cancelText'
        | 'confirmText'
        | 'showFooter'
        | 'footerLeft'
        | 'showCancel'
        | 'showConfirm'
        | 'destroyOnClose'
        | 'confirmAttrs'
        | 'cancelAttrs'
        | 'enableConfirm'
        | 'confirm'
        | 'loading'
        | 'bodyStyle'
        | 'fillSlot'
        | 'maximizeHeight'
        | 'hideHeaderIcon'
        | 'headerGradient'
        | keyof ElDialogInstance['$props']
      > &
      SybzStyleProps &
      SybzDimensionProps<SDialogSelfProps> &
      SybzThemeProps<SDialogSelfProps>
    $emit: ElDialogInstance['$emit'] &
      ElDrawerInstance['$emit'] &
      (<Event extends keyof SDialogEmits>(event: Event, ...args: SDialogEmits[Event]) => void)
    $slots: ElDialogInstance['$slots'] & {
      default?: () => any
      header?: () => any
      headerIcon?: () => any
      append?: () => any
      extra?: () => any
      'sub-title'?: () => any
      footerLeft?: () => any
      footer?: () => any
      target?: () => any
    }
    minimize: () => void
    restore: () => void
    toggleFullscreen: () => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
 */
declare const SDialog: SDialogComponent
export default SDialog
