import { ElTag } from 'element-plus'
import type { TagPropsPublic } from 'element-plus/es/components/tag'
import type {
  SCommonProps,
  STagSelfProps,
  STooltipProps,
  SybzComponentSize,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElTagInstance = InstanceType<typeof ElTag>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/tag/home.html | 查看文档}
 *
 * s-tag 标签组件，支持状态映射、主题和 mini / small / default / large 尺寸，mini 高度为 16px；文本溢出时自动省略并显示完整提示；tooltipAttrs 可透传并覆盖内部 s-tooltip 属性。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Tag 的公开属性。
 */
export type STagPublicProps = STagSelfProps & Omit<ElTagInstance['$props'], keyof STagSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/tag/home.html | 查看文档}
 */
export type STagComponent = {
  install: (app: import('vue').App) => void
  new <STag文档 = 'https://liulihao88.github.io/sybz-components/components/tag/home.html'>(): {
    $props: {
      color?: string
      /** CSS background，支持纯色、渐变及其他合法背景值 */
      background?: string
      hoverAnimation?: boolean
      options?: any[]
      value?: string | number
      primary?: string | number | boolean | any[]
      warning?: string | number | boolean | any[]
      danger?: string | number | boolean | any[]
      info?: string | number | boolean | any[]
      other?: string
      type?: TagPropsPublic['type']
      /** 标签尺寸，mini 为 16px 高的紧凑标签，默认 default */
      size?: SybzComponentSize | 'mini'
      config?: SybzRecord
      /** 透传给内部 s-tooltip 的属性，优先于溢出提示默认配置 */
      tooltipAttrs?: STooltipProps & SybzRecord
    } & Omit<
      ElTagInstance['$props'],
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'color'
      | 'background'
      | 'hoverAnimation'
      | 'options'
      | 'value'
      | 'primary'
      | 'warning'
      | 'danger'
      | 'info'
      | 'other'
      | 'type'
      | 'theme'
      | 'size'
      | 'config'
      | 'tooltipAttrs'
    > &
      SybzStyleProps &
      SybzDimensionProps<STagSelfProps> &
      SybzThemeProps<STagSelfProps>
    $emit: ElTagInstance['$emit']
    $slots: ElTagInstance['$slots'] & {
      default?: () => any
    }
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/tag/home.html | 查看文档}
 */
declare const STag: STagComponent
export default STag
