import { ElRadioGroup } from 'element-plus'
import type {
  SFieldTipContentAttrs,
  SRadioItem,
  SRadioOption,
  SRadioOptionContext,
  SRadioSelfProps,
  SFlexGapValue,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzThemeProps, SybzStyleProps } from '../component-props'

type ElRadioGroupInstance = InstanceType<typeof ElRadioGroup>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/radio/home.html | 查看文档}
 *
 * clearable 开启后再次点击已选项按 valueOnClear 清空，支持值或函数，默认 undefined；s-radio 单选组件，itemAttrs 统一设置每项属性、class 和 style，支持全局 radio.itemAttrs，单项配置优先；左侧 title 复用 s-comp-title 的 label 样式，默认解析白名单 HTML 和组件标签，dangerouslyUseHTMLString=false 时显示纯文本；required 显示必填星号，title 右侧支持说明提示图标；border=true 优先于 variant 并使用普通带边框单选项；普通 radio 的 gap 默认 16px，支持单值或 [水平, 垂直] 数组；button 忽略 gap、保持连续单行，超出时横向滚动；size 支持 mini 紧凑尺寸；选项对象支持 icon、iconAttrs。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus RadioGroup 的公开属性。
 */
export type SRadioPublicProps = SRadioSelfProps & Omit<ElRadioGroupInstance['$props'], keyof SRadioSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/radio/home.html | 查看文档}
 */
export type SRadioComponent = {
  install: (app: import('vue').App) => void
  new <SRadio文档 = 'https://liulihao88.github.io/sybz-components/components/radio/home.html'>(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 鼠标移入说明图标时显示的提示内容；默认空字符串，不显示图标 */
      content?: string
      /** 说明提示的图标和 tooltip 配置 */
      contentAttrs?: SFieldTipContentAttrs
      /** 每项公共属性；单项配置优先，style 支持 width / padding，默认 {} */
      itemAttrs?: SybzRecord
      /** 再次点击已选项取消选中，清空值为 undefined；默认 false */
      clearable?: boolean
      /** 清空时写入的值或返回该值的函数；默认 undefined */
      valueOnClear?: string | number | boolean | null | (() => string | number | boolean | null | undefined)
      /** 左侧标题，默认解析白名单 HTML 和组件标签；dangerouslyUseHTMLString=false 时显示纯文本 */
      title?: string
      /** 左侧标题前显示必填星号；默认 false */
      required?: boolean
      compTitleStyle?: SybzRecord
      /** 尺寸；mini 为紧凑尺寸 */
      size?: SybzComponentSize | 'mini'
      type?: '' | 'boolean' | 'simple'
      variant?: 'radio' | 'button'
      options?: SRadioOption[]
      /** 显示选项边框；默认 false，开启后优先于 variant，使用普通单选项 */
      border?: boolean
      /** 普通 radio 单值设置双向间距、数组按 [水平, 垂直] 设置，默认 16px；button 忽略 gap 并横向滚动 */
      gap?: string | number | [SFlexGapValue, SFlexGapValue]
      value?: string | number | boolean
      label?: string | number | boolean
      customLabel?: (context: SRadioOptionContext<SRadioItem>) => any
      customDisabled?: (context: SRadioOptionContext<SRadioItem>) => boolean
    } & Omit<
      ElRadioGroupInstance['$props'],
      | 'dangerouslyUseHTMLString'
      | 'content'
      | 'contentAttrs'
      | 'itemAttrs'
      | 'clearable'
      | 'valueOnClear'
      | 'title'
      | 'required'
      | 'compTitleStyle'
      | 'theme'
      | 'size'
      | 'type'
      | 'variant'
      | 'options'
      | 'border'
      | 'gap'
      | 'value'
      | 'label'
      | 'customLabel'
      | 'customDisabled'
    > &
      SybzStyleProps &
      SybzThemeProps<SRadioSelfProps>
    $emit: ElRadioGroupInstance['$emit']
    $slots: ElRadioGroupInstance['$slots'] & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/radio/home.html | 查看文档}
 */
declare const SRadio: SRadioComponent
export default SRadio
