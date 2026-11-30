import { ElDialog } from 'element-plus'
import type { ElDrawer } from 'element-plus'
import type {
  SDialogHandler,
  SDialogMode,
  SDialogSelfProps,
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
 * s-dialog 弹框组件，支持 Element Plus Dialog/Drawer 属性；subTitle 使用 SafeHtml 渲染且 sub-title 插槽优先；并支持 append、height、bodyStyle、loading 和 maximizeHeight 等扩展属性。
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
      mode?: SDialogMode
      variant?: SDialogVariant
      target?: string
      title?: string
      subTitle?: string
      /** 主标题后的纯文本，默认空字符串；append 插槽优先 */
      append?: string
      cancel?: SDialogHandler
      cancelText?: string
      confirmText?: string
      showFooter?: boolean
      showCancel?: boolean
      showConfirm?: boolean
      confirmAttrs?: SybzRecord
      cancelAttrs?: SybzRecord
      enableConfirm?: boolean
      confirm?: (...args: any[]) => any
      /** 是否在内容区域显示加载状态 */
      loading?: boolean
      /** 弹窗或抽屉内容区样式；例如 { padding: 0 } */
      bodyStyle?: import('vue').CSSProperties
      fillSlot?: boolean
      maximizeHeight?: boolean
      hideHeaderIcon?: boolean
    } & Omit<
      ElDialogInstance['$props'],
      | 'mode'
      | 'variant'
      | 'target'
      | 'title'
      | 'subTitle'
      | 'append'
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'theme'
      | 'cancel'
      | 'cancelText'
      | 'confirmText'
      | 'showFooter'
      | 'showCancel'
      | 'showConfirm'
      | 'confirmAttrs'
      | 'cancelAttrs'
      | 'enableConfirm'
      | 'confirm'
      | 'loading'
      | 'bodyStyle'
      | 'fillSlot'
      | 'maximizeHeight'
      | 'hideHeaderIcon'
    > &
      Omit<
        ElDrawerInstance['$props'],
        | 'mode'
        | 'variant'
        | 'target'
        | 'title'
        | 'subTitle'
        | 'append'
        | 'width'
        | 'w'
        | 'height'
        | 'h'
        | 'theme'
        | 'cancel'
        | 'cancelText'
        | 'confirmText'
        | 'showFooter'
        | 'showCancel'
        | 'showConfirm'
        | 'confirmAttrs'
        | 'cancelAttrs'
        | 'enableConfirm'
        | 'confirm'
        | 'loading'
        | 'bodyStyle'
        | 'fillSlot'
        | 'maximizeHeight'
        | 'hideHeaderIcon'
        | keyof ElDialogInstance['$props']
      > &
      SybzStyleProps &
      SybzDimensionProps<SDialogSelfProps> &
      SybzThemeProps<SDialogSelfProps>
    $emit: ElDialogInstance['$emit']
    $slots: ElDialogInstance['$slots'] & {
      default?: () => any
      header?: () => any
      headerIcon?: () => any
      append?: () => any
      'sub-title'?: () => any
      footer?: () => any
      target?: () => any
    }
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
 */
declare const SDialog: SDialogComponent
export default SDialog
