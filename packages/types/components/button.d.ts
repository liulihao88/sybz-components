import { ElButton } from 'element-plus'
import type { SButtonSelfProps } from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElButtonInstance = InstanceType<typeof ElButton>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
 *
 * s-button 按钮组件，bg 布尔值控制 text 按钮常显背景，字符串兼容背景色简写；color 为自定义按钮色，dark 调整其交互色，支持 ghost、plain、text、link 和禁用态，文字色使用 c；plain、text、link 和自定义 color 优先于主题 variant；time 为首次立即触发的点击节流，loading=false 只隐藏节流 loading；copy 支持悬停复制，icon 支持组件、图标名和 HTTP 图片；常规按钮 mini / small / default / large 高度为 20 / 24 / 32 / 40px，默认 default。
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
      /** 点击跳转地址；保持 button 渲染，click.prevent 可阻止跳转 */
      href?: string
      /** 链接打开目标 */
      target?: '_blank' | '_parent' | '_self' | '_top'
      /** 首次点击立即触发，time 毫秒内忽略重复点击；默认 0，loading=false 只隐藏节流 loading */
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
      /** 文字按钮是否常显背景；字符串兼容背景色简写，默认 false */
      bg?: boolean | string
      /** 自定义按钮颜色，自动计算交互色；文字色请使用 c */
      color?: string
      /** 配合 color 计算深色交互色，支持 ghost / plain / text / link；默认 false */
      dark?: boolean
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
      | 'bg'
      | 'color'
      | 'dark'
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'hoverAnimation'
      | 'ghost'
      | 'iconPlacement'
    > &
      Omit<SybzStyleProps, 'bg'> &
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
