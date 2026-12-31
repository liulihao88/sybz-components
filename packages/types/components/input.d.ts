import { ElInput } from 'element-plus'
import type {
  SFieldErrorMode,
  SFormRule,
  SFieldTipContentAttrs,
  SInputAttrs,
  SInputEmits,
  SInputSelfProps,
  SQuickFillValue,
  SybzComponentSize,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzThemeProps, SybzStyleProps } from '../component-props'

type ElInputInstance = InstanceType<typeof ElInput>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/input/home.html | 查看文档}
 *
 * s-input 输入框组件，移动端未指定宽度时默认 100%；设置 maxlength 后默认显示已输入字数 / 最大字数，showWordLimit 可显式关闭统计；prepend / prefix / suffix / append 支持字符串或数字属性简写及同名插槽，插槽优先，prepend 优先于 title；inputAttrs 可配置内部输入组件的属性、事件和样式，同名配置优先于外层；inputAttrs.width 仅控制中间输入区宽度，不包含 title、prepend 和 append；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；宽高由通用样式属性 width / w / height / h 控制；支持上边框嵌入标题、一键清空、溢出提示、自动补全、输入防抖事件、快捷搜索按钮、quickOptions 快速填充和右侧说明提示图标；v-model 始终立即更新，debounce 控制 debounced-input 事件的延迟，true 为 500ms，开启 search 后清空默认触发空值搜索，@clear 可覆盖；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Input 的公开属性。
 */
export type SInputPublicProps = SInputSelfProps & Omit<ElInputInstance['$props'], keyof SInputSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/input/home.html | 查看文档}
 */
export type SInputComponent = {
  install: (app: import('vue').App) => void
  new <SInput文档 = 'https://liulihao88.github.io/sybz-components/components/input/home.html'>(): {
    $props: {
      /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
      dangerouslyUseHTMLString?: boolean
      /** 鼠标移入说明图标时显示的提示内容；默认空字符串，不显示图标 */
      content?: string
      /** 说明提示的图标和 tooltip 配置 */
      contentAttrs?: SFieldTipContentAttrs
      /**
       * 校验规则，写法同 s-form / el-form-item 的 rules；规则带 required: true 时显示红色星号。
       * trigger 默认 ['blur', 'change']，传 [] 表示只在手动 validate() 时校验。
       */
      rules?: SFormRule | SFormRule[]
      /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
      errorMode?: SFieldErrorMode
      /** 快速填充的候选值，支持基础值或 { label, value, disabled, icon, iconAttrs }；支持长按连续触发，禁用方向键切换，不显示键盘焦点框 */
      quickOptions?: SQuickFillValue[]
      /** 快速填充组位置，默认 left */
      quickPosition?: 'left' | 'right' | 'top' | 'bottom'
      /** 透传给快速填充按钮组的属性；clearable 默认 true，可显式关闭 */
      quickAttrs?: SybzRecord
      modelValue: any
      /** 仅在左侧显示必填星号；默认 false，不触发校验 */
      required?: boolean
      compTitleStyle?: SybzRecord
      /** 嵌在输入框上边框的标题，与左侧前缀 title 区分；默认空字符串 */
      topTitle?: string
      /** 输入框外前置文本，同名插槽优先，此属性优先于 title；默认空字符串 */
      prepend?: string | number
      /** 输入框内前缀文本，同名插槽优先；默认空字符串 */
      prefix?: string | number
      /** 输入框内后缀文本，同名插槽优先；默认空字符串 */
      suffix?: string | number
      /** 输入框外后置文本，同名插槽优先；默认空字符串 */
      append?: string | number
      /** 最大输入长度；设置后默认显示已输入字数 / 最大字数 */
      maxlength?: string | number
      size?: SybzComponentSize
      /** 是否显示字数统计；设置 maxlength 时默认显示，可显式关闭 */
      showWordLimit?: boolean | string
      block?: boolean
      disPlaceholder?: string
      subAttrs?: SybzRecord
      /** 内部输入组件的属性和样式；width 仅控制输入区，同名配置优先于外层；默认 {} */
      inputAttrs?: SInputAttrs
      /** 输入内容溢出提示的 tooltip 属性 */
      tooltipAttrs?: SybzRecord
      hideTooltip?: boolean
      options?: any[]
      /** 是否在清空图标右侧显示搜索按钮；点击或按 Enter 时触发 search 事件，默认 false */
      search?: boolean
      /** debounced-input 事件的防抖时间；true 为 500ms，false 或 0 为立即触发；v-model 始终立即更新 */
      debounce?: boolean | number
    } & Omit<
      ElInputInstance['$props'],
      | 'dangerouslyUseHTMLString'
      | 'content'
      | 'contentAttrs'
      | 'rules'
      | 'errorMode'
      | 'quickOptions'
      | 'quickPosition'
      | 'quickAttrs'
      | 'modelValue'
      | 'required'
      | 'compTitleStyle'
      | 'topTitle'
      | 'prepend'
      | 'prefix'
      | 'suffix'
      | 'append'
      | 'maxlength'
      | 'size'
      | 'theme'
      | 'showWordLimit'
      | 'block'
      | 'disPlaceholder'
      | 'subAttrs'
      | 'inputAttrs'
      | 'tooltipAttrs'
      | 'hideTooltip'
      | 'options'
      | 'search'
      | 'debounce'
    > &
      SybzStyleProps &
      SybzThemeProps<SInputSelfProps>
    $emit: ElInputInstance['$emit'] &
      (<Event extends keyof SInputEmits>(event: Event, ...args: SInputEmits[Event]) => void)
    $slots: ElInputInstance['$slots'] & {
      default?: () => any
      prepend?: () => any
      prefix?: () => any
      suffix?: () => any
      append?: () => any
    }
    validate: (options?: { showMessage?: boolean }) => Promise<boolean>
    clearValidate: () => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/input/home.html | 查看文档}
 */
declare const SInput: SInputComponent
export default SInput
