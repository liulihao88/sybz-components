import type { SybzComponentTheme } from '../../../types/component-props'
import type { ButtonPropsPublic } from 'element-plus/es/components/button'

export interface SButtonSelfProps {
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
  /** 组件主题 */
  theme?: SybzComponentTheme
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
  /** 按钮宽度，数字会按工具方法补单位 */
  width?: string | number | boolean
  w?: string | number | boolean
  /** 按钮高度，数字会按工具方法补单位 */
  height?: string | number | boolean
  h?: string | number | boolean
  /** 是否开启 hover 动效 */
  hoverAnimation?: boolean
  /** 幽灵按钮，使背景透明并反转文字和边框颜色 */
  ghost?: boolean
  /** 按钮图标的位置 */
  iconPlacement?: 'start' | 'end'
}

export type SButtonProps = SButtonSelfProps & Partial<Omit<ButtonPropsPublic, keyof SButtonSelfProps>>

export type SButtonEmits = {
  click: (evt: MouseEvent) => boolean
}
