import { ElInputNumber } from 'element-plus'
import type {
  SFieldErrorMode,
  SFieldTipContentAttrs,
  SFormRule,
  SInputNumberEmits,
  SInputNumberSelfProps,
  SQuickFillValue,
  SybzComponentSize,
  SybzComponentTheme,
  SybzRecord,
} from '../component-props'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElInputNumberInstance = InstanceType<typeof ElInputNumber>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/inputNumber/home.html | 查看文档}
 *
 * s-input-number 数字输入框组件，移动端未指定宽度时默认 100%；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；支持上边框嵌入标题、右侧说明提示图标、quickOptions 快速填充值；同时设置 min 和 max 时默认启用 loop，显式传入 loop 优先；右侧增减按钮长按 300ms 后按 50ms 间隔连续步进；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus InputNumber 的公开属性。
 */
export type SInputNumberPublicProps = SInputNumberSelfProps &
  Omit<ElInputNumberInstance['$props'], keyof SInputNumberSelfProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/inputNumber/home.html | 查看文档}
 */
export type SInputNumberComponent = {
  install: (app: import('vue').App) => void
  new <SInputNumber文档 = 'https://liulihao88.github.io/sybz-components/components/inputNumber/home.html'>(): {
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
      /** 快速填充的候选值，支持基础值或 { label, value, disabled, icon, iconAttrs }；支持长按连续触发，禁用方向键切换，不显示键盘焦点框 */
      quickOptions?: SQuickFillValue[]
      /** 快速填充组位置，默认 left */
      quickPosition?: 'left' | 'right' | 'top' | 'bottom'
      /** 透传给快速填充按钮组的属性；clearable 默认 true，可显式关闭 */
      quickAttrs?: SybzRecord
      /** 绑定值 */
      modelValue?: number
      /** 同时设置 min 和 max 时默认循环；显式设置 loop 可覆盖 */
      loop?: boolean
      title?: string
      /** 嵌在输入框上边框的标题，与左侧前缀 title 区分；默认空字符串 */
      topTitle?: string
      compTitleStyle?: SybzRecord
      size?: SybzComponentSize
      subAttrs?: SybzRecord
    } & Omit<
      ElInputNumberInstance['$props'],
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
      | 'loop'
      | 'title'
      | 'topTitle'
      | 'compTitleStyle'
      | 'width'
      | 'w'
      | 'height'
      | 'h'
      | 'theme'
      | 'size'
      | 'subAttrs'
    > &
      SybzStyleProps &
      SybzDimensionProps<SInputNumberSelfProps> &
      SybzThemeProps<SInputNumberSelfProps>
    $emit: ElInputNumberInstance['$emit'] &
      (<Event extends keyof SInputNumberEmits>(event: Event, ...args: SInputNumberEmits[Event]) => void)
    $slots: ElInputNumberInstance['$slots'] & Record<string, (...args: any[]) => any>
    validate: (options?: { showMessage?: boolean }) => Promise<boolean>
    clearValidate: () => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/inputNumber/home.html | 查看文档}
 */
declare const SInputNumber: SInputNumberComponent
export default SInputNumber
