import { ElCheckboxGroup } from 'element-plus'
import type {
  SIconProps,
  SCheckboxOptionContext,
  SCheckboxSelfProps,
  SFlexGap,
  SFlexGapValue,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzThemeProps, SybzStyleProps } from '../component-props'

type ElCheckboxGroupInstance = InstanceType<typeof ElCheckboxGroup>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
 *
 * s-checkbox 多选组件，左侧 title 复用 s-comp-title 的 label 样式，required 显示必填星号，title 右侧支持说明提示图标；支持全选、gap 单值或 [水平, 垂直] 数组和 variant="checkbox|button"。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus CheckboxGroup 的公开属性。
 */
export type SCheckboxPublicProps = SCheckboxSelfProps &
  Omit<ElCheckboxGroupInstance['$props'], keyof SCheckboxSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
 */
export type SCheckboxComponent = {
  install: (app: import('vue').App) => void
  new <SCheckbox文档 = 'https://liulihao88.github.io/sybz-components/components/checkbox/home.html'>(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 鼠标移入说明图标时显示的提示内容；默认空字符串，不显示图标 */
      content?: string
      /** 透传给说明图标的属性；可覆盖默认的 warning 图标、颜色和大小 */
      iconAttrs?: SIconProps & SybzRecord
      /** 透传给说明提示 tooltip 的属性，例如 placement、effect、width */
      tooltipAttrs?: SybzRecord
      /** 左侧标题；button 模式显示为紧凑文字标签 */
      title?: string
      /** 左侧标题前显示必填星号；默认 false */
      required?: boolean
      /** 标题样式 */
      compTitleStyle?: SybzRecord
      type?: '' | 'simple'
      options?: any[]
      variant?: 'checkbox' | 'button'
      modelValue?: any[]
      label?: string
      value?: string
      showAll?: boolean
      attrs?: SybzRecord
      customDisabled?: (context: SCheckboxOptionContext<SybzRecord>) => boolean
      customLabel?: (context: SCheckboxOptionContext<SybzRecord>) => any
      /** 单值设置水平间距（垂直间距为 8px）；数组按 [水平, 垂直] 设置 */
      gap?: SFlexGap
    } & Omit<
      ElCheckboxGroupInstance['$props'],
      | 'dangerouslyUseHTMLString'
      | 'content'
      | 'iconAttrs'
      | 'tooltipAttrs'
      | 'title'
      | 'required'
      | 'compTitleStyle'
      | 'type'
      | 'options'
      | 'variant'
      | 'modelValue'
      | 'label'
      | 'value'
      | 'showAll'
      | 'attrs'
      | 'customDisabled'
      | 'customLabel'
      | 'gap'
      | 'theme'
    > &
      SybzStyleProps &
      SybzThemeProps<SCheckboxSelfProps>
    $emit: ElCheckboxGroupInstance['$emit']
    $slots: ElCheckboxGroupInstance['$slots'] & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
 */
declare const SCheckbox: SCheckboxComponent
export default SCheckbox
