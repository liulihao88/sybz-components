import type {
  SIconProps,
  SIconValue,
  SIconSpin,
  SIconCursor,
  SIconSource,
  SIconType,
  SIconVariant,
  SWarningProps,
  SWarningSize,
  SWarningType,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzThemeProps, SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/warning/home.html | 查看文档}
 *
 * s-warning 提示组件，间距使用通用 ml 等样式属性；type 支持 primary、success、info、simple、warning、danger，默认和未知值回退 primary（不支持 error），icon 可直接指定图标；iconAttrs.color 优先于 type；size 支持 mini、small、default、large；正文优先使用 content 插槽，其次默认插槽，最后 content 属性（默认空字符串）；尺寸统一使用 useStyleProps 的 w/width、h/height，指定高度后内容垂直居中。
 *
 * 先提示 sybz 自身属性。
 */
export type SWarningComponent = {
  install: (app: import('vue').App) => void
  new <SWarning文档 = 'https://liulihao88.github.io/sybz-components/components/warning/home.html'>(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      content?: string
      title?: string
      type?: SWarningType
      /** true 使用默认图标，false 隐藏，或直接传图标名称 / 组件 */
      icon?: boolean | SIconValue
      size?: SWarningSize
      customStyle?: SybzRecord
      /** 图标配置；color 优先于图标 type 和提示类型 */
      iconAttrs?: SIconProps & SybzRecord
    } & SybzStyleProps &
      SybzThemeProps<SWarningProps>
    $slots: {
      default?: () => any
      title?: () => any
      content?: () => any
      icon?: () => any
    }
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/warning/home.html | 查看文档}
 */
declare const SWarning: SWarningComponent
export default SWarning
