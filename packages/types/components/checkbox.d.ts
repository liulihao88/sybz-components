import { ElCheckboxGroup } from 'element-plus'
import type {
  SCheckboxEmits,
  SFieldTipContentAttrs,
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
 * s-checkbox 多选组件，统一使用全局合并配置；options 与默认插槽均支持全选和反选；每次有效变更只触发一次 update:modelValue 和 change（完整数组）；设置 min 或 max 时 showAll 默认 false（显式值优先），否则默认 true；min/max 由组件统一校验，约束鼠标、键盘、全选及反选操作，触及限制时默认提示最少选/最多选 x 个；左侧 title 复用 s-comp-title 的 label 样式，required 显示必填星号，title 右侧支持说明提示图标；全选和反选只操作可选项，批量选中、清空或反选保留禁用项原值；border 默认 false，普通选项、全选项和默认插槽中的选项支持边框，单项 border 优先，border=true 优先于 variant 并使用普通多选项；支持 gap 单值或 [水平, 垂直] 数组、size="mini|small|default|large" 和 variant="checkbox|button"；选项对象支持 label、value、disabled、slot、icon、iconAttrs。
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
      /** 说明提示的图标和 tooltip 配置 */
      contentAttrs?: SFieldTipContentAttrs
      /** 显示选项边框；默认 false，开启后优先于 variant，使用普通多选项；单项 border 优先 */
      border?: boolean
      /** 最少选择数量；触及限制时默认提示 */
      min?: number
      /** 最多选择数量；触及限制时默认提示 */
      max?: number
      /** 左侧标题；button 模式显示为紧凑文字标签 */
      title?: string
      /** 左侧标题前显示必填星号；默认 false */
      required?: boolean
      /** 标题样式 */
      compTitleStyle?: SybzRecord
      type?: '' | 'simple'
      /** 选项，支持基础值或对象；对象支持 label、value、disabled、slot、icon、iconAttrs */
      options?: any[]
      variant?: 'checkbox' | 'button'
      modelValue?: any[]
      label?: string
      value?: string
      /** 是否显示全选和反选；设置 min 或 max 时默认 false，否则默认 true；显式值优先 */
      showAll?: boolean
      attrs?: SybzRecord
      customDisabled?: (context: SCheckboxOptionContext<SybzRecord>) => boolean
      customLabel?: (context: SCheckboxOptionContext<SybzRecord>) => any
      /** 单值设置水平间距（垂直间距为 8px）；数组按 [水平, 垂直] 设置 */
      gap?: SFlexGap
      /** 尺寸；mini 为紧凑尺寸 */
      size?: SybzComponentSize | 'mini'
    } & Omit<
      ElCheckboxGroupInstance['$props'],
      | 'dangerouslyUseHTMLString'
      | 'content'
      | 'contentAttrs'
      | 'border'
      | 'min'
      | 'max'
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
      | 'size'
    > &
      SybzStyleProps &
      SybzThemeProps<SCheckboxSelfProps>
    $emit: <Event extends keyof SCheckboxEmits>(event: Event, ...args: SCheckboxEmits[Event]) => void
    $slots: ElCheckboxGroupInstance['$slots'] & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
 */
declare const SCheckbox: SCheckboxComponent
export default SCheckbox
