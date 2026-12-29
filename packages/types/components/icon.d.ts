import type {
  SIconSpin,
  SIconValue,
  SIconProps,
  SIconCursor,
  SIconSource,
  SIconType,
  SIconVariant,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/icon/home.html | 查看文档}
 *
 * color 支持语义色与 CSS 颜色；spin 支持布尔值、每圈毫秒数或旋转配置对象；Iconify 图标查询：https://icon-sets.iconify.design/；s-icon 图标组件，支持 Element Plus、Iconify、CSS class、SVG、在线图片和 Vue 图标组件等图标来源；href 和 target 控制链接跳转，link 控制鼠标移入配色；attrs 透传给当前图标节点，tooltipAttrs 及普通未声明属性透传给 tooltip；width / height 控制容器宽高，仅设置一边时保持正方形；背景圆角使用通用 br 属性；preview 点击预览图片或 SVG 图标。
 *
 * 先提示 sybz 自身属性。
 */
declare const SIcon: {
  install: (app: import('vue').App) => void
  new <
    SIcon文档 = 'https://liulihao88.github.io/sybz-components/components/icon/home.html',
    Iconify图标查询 = 'https://icon-sets.iconify.design/',
  >(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 无限旋转：true 使用 2000ms，数字为每圈毫秒数，也可配置对象；默认 false */
      spin?: SIconSpin
      /** 图标；支持 Vue 组件、Element Plus 图标名、Iconify 名称和在线图片 URL，业务图标推荐使用 Tabler，例如 `tabler:home` */
      icon?: SIconValue
      /** 语义色（如 warning / primary）或 CSS 颜色，优先于 type */
      color?: string
      size?: string | number
      /** 鼠标指针样式，支持任意 CSS cursor 值；默认值：pointer */
      cursor?: SIconCursor
      /** 鼠标移入时是否启用轻微上浮动画；默认值：false */
      hoverAnimation?: boolean
      /** 点击预览图片或 SVG 图标；默认 false */
      preview?: boolean
      /** 鼠标移入高亮：默认色矢量图标线条变主题主色，语义色图标和图片 / Emoji 同色系加深；默认值：false */
      highlight?: boolean
      /** 链接图标的鼠标移入配色，与 s-button link 一致；默认值：false */
      link?: boolean
      /** 链接地址；设置后图标可直接跳转，默认值：'' */
      href?: string
      /** 链接打开方式，默认值：_self */
      target?: '_blank' | '_parent' | '_self' | '_top'
      /** 阴影显示时机，语义同 s-card；默认值：never */
      shadow?: 'always' | 'never' | 'hover'
      /** 图标旋转角度，数字及数字字符串按 deg 处理 */
      rotate?: string | number
      disabled?: boolean
      /** 图标来源；默认值：auto，可自动识别在线图片 URL 和 Iconify 名称 */
      source?: SIconSource
      /** 图标语义类型；默认值：undefined */
      type?: SIconType
      /** 图标视觉样式；默认值：plain */
      variant?: SIconVariant
      /** 透传给当前图标来源对应的内部节点；默认插槽内容由调用方自行设置属性 */
      attrs?: SybzRecord
      /** 透传给内部 tooltip 的属性，例如 showAfter、placement、effect；默认 {} */
      tooltipAttrs?: SybzRecord
    } & SybzStyleProps &
      SybzDimensionProps<SIconProps> &
      SybzThemeProps<SIconProps>
    $slots: {
      default?: () => any
    }
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/icon/home.html | 查看文档}
 */
export type SIconComponent = typeof SIcon
export default SIcon
