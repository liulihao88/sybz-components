import type { SybzComponentSize, SybzComponentTheme } from '../component-props'
import type {
  SMenuFieldNames,
  SMenuFooterConfig,
  SMenuHeaderConfig,
  SMenuIcon,
  SMenuItem,
  SMenuItemDetail,
  SMenuProps,
  SMenuSelfProps,
  SMenuSizeConfig,
} from '../../components/menu/src/types'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/menu/home.html | 查看文档}
 *
 * s-menu 递归菜单组件，移动端未指定宽度时默认 100%，且不使用悬停展开；支持路由、图标、分组、默认展开、collapsible 控制是否允许收起、expandOnHover 控制收起后鼠标移入是否临时悬浮展开（展开宽度不挤占布局），header/footer 头尾配置及 header 内的 append 插槽（支持响应式对象、handler 点击回调、class/style 和折叠悬浮文案），默认插槽可在菜单列表下方放项目、最近记录等自定义内容，以及由 variant 控制的明暗外观和由 theme 控制的强调色（light 始终为白色背景）。size 支持 small / default / large 预设或配置对象，可统一设置字号、宽高、行高、内边距、图标和列表内边距；autoHeight 从顶部排列菜单，仅空间不足时压缩菜单项尺寸。
 *
 * 先提示 sybz 自身属性。
 */
export type SMenuComponent = {
  install: (app: import('vue').App) => void
  new <SMenu文档 = 'https://liulihao88.github.io/sybz-components/components/menu/home.html'>(): {
    $props: {
      modelValue?: string
      options?: SMenuItem[]
      fieldNames?: SMenuFieldNames
      router?: boolean
      defaultOpenAll?: boolean
      defaultOpeneds?: string[]
      /** 菜单尺寸：预设 small / default / large；也可传对象精细控制字号、宽高、行高、内边距和图标 */
      size?: SybzComponentSize | SMenuSizeConfig
      /** 是否自适应菜单项尺寸：展开时四边保持 16px padding，收起时为 4px，仅空间不足时压缩菜单项 */
      autoHeight?: boolean
      /** 深色模式背景色；浅色模式始终为白色 */
      backgroundColor?: string
      /** 深色模式文字颜色 */
      textColor?: string
      /** 深色模式激活文字颜色 */
      activeTextColor?: string
      /** 是否收起菜单；收起时仅菜单列表 padding 为 4px，头部和底部保持 16px */
      collapse?: boolean
      /** 是否允许收起；设为 false 时保持展开并隐藏收缩按钮 */
      collapsible?: boolean
      /** 收起后鼠标移入是否临时展开，默认 true；展开宽度用负外边距抵消，不挤占布局（悬浮覆盖），移出后恢复收起；移动端不生效 */
      expandOnHover?: boolean
      /** 明暗外观：light 为白色背景，dark 为深色背景 */
      variant?: 'dark' | 'light'
      header?: SMenuHeaderConfig
      /** @deprecated 请使用 header */
      headerConfig?: SMenuHeaderConfig
      footer?: SMenuFooterConfig
    } & SybzStyleProps &
      SybzDimensionProps<SMenuSelfProps> &
      SybzThemeProps<SMenuSelfProps>
    $slots: {
      default?: () => any
      header?: () => any
      append?: () => any
      footer?: () => any
    }
    $emit: (event: 'update:modelValue' | 'update:collapse' | 'select', ...args: any[]) => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/menu/home.html | 查看文档}
 */
declare const SMenu: SMenuComponent
export default SMenu
