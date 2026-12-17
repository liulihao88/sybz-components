import { ElButton } from 'element-plus'
import type { SButtonSelfProps } from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElButtonInstance = InstanceType<typeof ElButton>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
 *
 * s-button 按钮组件，copy 支持悬停复制，icon 支持 Element Plus 图标组件、图标名称、Iconify 名称和 HTTP 图片，并支持链接、主题、图标位置、round 圆角和 ghost 幽灵按钮；size 默认 default，常规按钮的 mini / small / default / large 高度为 20 / 24 / 32 / 40px，mini 的 padding 为 2px。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Button 的公开属性。
 */
export type SButtonPublicProps = SButtonSelfProps & Omit<ElButtonInstance['$props'], keyof SButtonSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
 */
export type SButtonComponent = {
  install: (app: import('vue').App) => void
  new <SButton文档 = 'https://liulihao88.github.io/sybz-components/components/button/home.html'>(): {
    $props: {
      /** 悬停显示复制图标；true 复制文字，字符串指定内容，默认 false */
      copy?: boolean | string
      /** 链接地址，设置后按钮会渲染为可直接打开 URL 的链接 */
      href?: string
      /** 链接打开目标 */
      target?: '_blank' | '_parent' | '_self' | '_top'
      /** 点击后进入 loading 状态的毫秒数，0 表示不启用点击节流 loading */
      time?: number
      /** 按钮提示内容，设置后会用 s-tooltip 包裹按钮 */
      content?: string
      /** 透传给 s-tooltip 的属性 */
      tooltipAttrs?: Record<string, any>
      /** 是否允许 tooltip 内容作为 HTML 片段渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 主题按钮变体 */
      variant?: '' | 'outline' | 'gradient'
      /** 按钮尺寸，默认 default；常规按钮高度依次为 20 / 24 / 32 / 40px */
      size?: 'mini' | 'small' | 'default' | 'large'
      /** 是否显示为圆角按钮 */
      round?: boolean
      /** 是否开启 hover 动效 */
      hoverAnimation?: boolean
      /** 幽灵按钮，使背景透明并反转文字和边框颜色 */
      ghost?: boolean
      /** 按钮图标的位置 */
      iconPlacement?: 'start' | 'end'
    } & Omit<
      ElButtonInstance['$props'],
      | 'copy'
      | 'href'
      | 'target'
      | 'time'
      | 'content'
      | 'tooltipAttrs'
      | 'dangerouslyUseHTMLString'
      | 'theme'
      | 'variant'
      | 'size'
      | 'round'
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'hoverAnimation'
      | 'ghost'
      | 'iconPlacement'
    > &
      SybzStyleProps &
      SybzDimensionProps<SButtonSelfProps> &
      SybzThemeProps<SButtonSelfProps>
    $emit: ElButtonInstance['$emit']
    $slots: ElButtonInstance['$slots'] & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
 */
declare const SButton: SButtonComponent
export default SButton
