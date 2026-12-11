import { ElInput } from 'element-plus'
import type {
  SFieldErrorMode,
  SFormRule,
  SFieldTipContentAttrs,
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
 * s-input 输入框组件，inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；宽高由通用样式属性 width / w / height / h 控制；支持上边框嵌入标题、一键清空、溢出提示、自动补全、输入防抖事件、快捷搜索按钮、quickOptions 快速填充和右侧说明提示图标；v-model 始终立即更新，debounce 控制 debounced-input 事件的延迟，true 为 500ms，开启 search 后清空默认触发空值搜索，@clear 可覆盖。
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
      /** 输入区宽度，不包含标题、说明和快捷选项；默认自适应 */
      inputWidth?: string | number
      /** 快速填充的候选值，支持基础值或 { label, value, disabled } */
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
      maxlength?: string | number
      hideMaxLengthError?: boolean
      maxLengthErrorText?: string
      size?: SybzComponentSize
      showWordLimit?: boolean | string
      block?: boolean
      disPlaceholder?: string
      subAttrs?: SybzRecord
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
      | 'inputWidth'
      | 'quickOptions'
      | 'quickPosition'
      | 'quickAttrs'
      | 'modelValue'
      | 'required'
      | 'compTitleStyle'
      | 'topTitle'
      | 'maxlength'
      | 'hideMaxLengthError'
      | 'maxLengthErrorText'
      | 'size'
      | 'theme'
      | 'showWordLimit'
      | 'block'
      | 'disPlaceholder'
      | 'subAttrs'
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
