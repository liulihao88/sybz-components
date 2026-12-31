import type { SybzComponentTheme } from '@sybz-components/utils'
import type { SybzTextColor } from '../hooks/useStyleProps'
import type { Component, CSSProperties, VNodeChild } from 'vue'
import type { EditorProps } from 'md-editor-v3'
import type { InputPropsPublic } from 'element-plus/es/components/input/src/input'
import type { InputNumberPropsPublic } from 'element-plus/es/components/input-number'
import type { ButtonPropsPublic } from 'element-plus/es/components/button'
import type { CheckboxGroupPropsPublic } from 'element-plus/es/components/checkbox'
import type { SwitchPropsPublic } from 'element-plus/es/components/switch'
import type { DialogPropsPublic } from 'element-plus/es/components/dialog'
import type { DrawerPropsPublic } from 'element-plus/es/components/drawer'
import type { DatePickerPropsPublic } from 'element-plus/es/components/date-picker/src/props'
import type { DescriptionPropsPublic } from 'element-plus/es/components/descriptions/src/description'
import type { SelectPropsPublic } from 'element-plus/es/components/select'
import type { ElTooltipPropsPublic } from 'element-plus/es/components/tooltip'
import type { ImagePropsPublic } from 'element-plus/es/components/image/src/image'
import type { EmptyPropsPublic } from 'element-plus/es/components/empty'
import type { PopoverPropsPublic } from 'element-plus/es/components/popover'
import type { ProgressPropsPublic } from 'element-plus/es/components/progress'
import type { PaginationPropsPublic } from 'element-plus/es/components/pagination/src/pagination'
import type { RadioGroupPropsPublic } from 'element-plus/es/components/radio'
import type { TabsPropsPublic } from 'element-plus/es/components/tabs'
import type { ElInput, MenuProps } from 'element-plus'
import type { TagPropsPublic } from 'element-plus/es/components/tag'
import type { RowPropsPublic } from 'element-plus/es/components/row'
import type {
  UploadPropsPublic,
  UploadRawFile,
  UploadRequestOptions,
  UploadUserFile,
} from 'element-plus/es/components/upload'
import type { SElementPlusIconName } from './element-plus-icon-names'

/** 组件主题：default（默认）、chenghua、shijingshan、sybz（思云博智）、gulou（福州鼓楼）。 */
export type { SybzComponentTheme } from '@sybz-components/utils'
export type SybzComponentSize = 'small' | 'default' | 'large'
/** 移动端适配模式：pc 默认 PC 端，mobile 强制移动端，auto 按视口宽度自动判断。 */
export type SybzDeviceMode = 'pc' | 'mobile' | 'auto'
export type SybzRecord = Record<string, any>

/** 长度类样式值：尺寸 token（`small` / `default` / `large`）、数字（自动补 `px`）或任意 CSS 长度字符串。 */
export type SybzLength = SybzComponentSize | number | (string & {})
/** 内外边距允许裸写；`true` 等价于 `small`（8px），`false` 不设置。 */
export type SybzSpacing = SybzLength | boolean
/** 宽高支持裸写或 `true` 表示 100%，`false` 表示不设置。 */
export type SybzDimension = SybzLength | boolean

/**
 * Mantine 风格的样式简写属性（Style Props）。
 *
 * 所有 sybz 组件都通过全局 mixin 自动接受这些属性，直接以简写作为 prop 传入，
 * 例如 `<s-flex gap="small" m="10px" fs="14px">`。长度类属性支持尺寸 token
 * （`small` / `default` / `large`，分别对应 8 / 16 / 24px），数值会自动补全为 `px`。
 * `color` / `c` 支持文字层级和 `primary` / `success` / `warning` / `danger` / `info`
 * 语义色，均按当前主题解析。
 */
export interface SybzStyleProps {
  // 内边距与外边距
  m?: SybzSpacing
  mt?: SybzSpacing
  mb?: SybzSpacing
  ml?: SybzSpacing
  mr?: SybzSpacing
  mx?: SybzSpacing
  my?: SybzSpacing
  p?: SybzSpacing
  pt?: SybzSpacing
  pb?: SybzSpacing
  pl?: SybzSpacing
  pr?: SybzSpacing
  px?: SybzSpacing
  py?: SybzSpacing
  // 字体与文本
  fs?: SybzLength
  fw?: string | number | boolean
  /** fw 的别名；裸写时为 bold */
  bold?: string | number | boolean
  lh?: string | number
  ta?: string
  tt?: string
  td?: string
  ff?: string
  lts?: SybzLength
  // 尺寸与定位
  width?: SybzDimension
  height?: SybzDimension
  w?: SybzDimension
  h?: SybzDimension
  minw?: SybzLength
  maxw?: SybzLength
  minh?: SybzLength
  maxh?: SybzLength
  pos?: string
  top?: SybzLength
  bottom?: SybzLength
  left?: SybzLength
  right?: SybzLength
  inset?: SybzLength
  z?: string | number
  cursor?: CSSProperties['cursor'] | boolean
  // 弹性盒子
  flex?: string | number
  alignSelf?: 'auto' | 'normal' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | 'flex-start' | 'flex-end'
  order?: number
  // 背景与边框
  bg?: string
  /** 文字色：文字层级、主题语义色或 CSS 颜色。 */
  c?: SybzTextColor
  opacity?: string | number
  bd?: string
  bdr?: string
  bdl?: string
  bdt?: string
  bdb?: string
  /** 圆角允许裸写；`true` 等价于 `small`（8px），`false` 不设置。 */
  br?: SybzLength | boolean
}

/** 组件自身的宽高属性保留精确类型，在组件悬浮概览中折叠显示。 */
export type SybzDimensionProps<Props> = Pick<Props, Extract<keyof Props, 'w' | 'width' | 'h' | 'height'>>
/** 保留每个组件自己的 theme 可选值，在组件悬浮概览中折叠显示。 */
export type SybzThemeProps<Props> = Pick<Props, Extract<keyof Props, 'theme'>>
export type { SElementPlusIconName } from './element-plus-icon-names'
export type SIconName = SElementPlusIconName | (string & {})
export type SIconValue = SIconName | Component
export type SIconSource = 'auto' | 'element-plus' | 'iconify' | 'css' | 'svg' | 'url'
export type SIconType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type SIconVariant = 'plain' | 'light' | 'solid'
export type SIconCursor =
  | 'pointer'
  | 'default'
  | 'help'
  | 'move'
  | 'grab'
  | 'grabbing'
  | 'not-allowed'
  | 'zoom-in'
  | 'zoom-out'
  | (string & {})

export type SImageSrcResolver = (src: string) => string | undefined

export type SUploadRequestContext = Omit<UploadRequestOptions, 'file'>
export type SUploadRequest = (file: UploadRawFile, context: SUploadRequestContext) => XMLHttpRequest | Promise<unknown>
export type SUploadCancel = (file: UploadRawFile, context: SUploadRequestContext) => void | Promise<void>
export type SUploadValidationReason = 'type' | 'size' | 'before-upload'

export interface SUploadSelfProps {
  /** 双向绑定的文件列表 */
  modelValue?: UploadUserFile[]
  /** 单个文件最大字节数，Infinity 表示不限制 */
  maxFileSizeBytes?: number
  /** 自定义上传接口 */
  request?: SUploadRequest
  /** 取消上传时调用，可用于取消业务请求或分片任务 */
  cancel?: SUploadCancel
  /** 校验失败时是否显示消息提示 */
  showValidationMessage?: boolean
  /** 空状态主文案 */
  placeholder?: string
  /** 空状态辅助文案 */
  tip?: string
}

export type SUploadProps = SUploadSelfProps &
  Partial<Omit<UploadPropsPublic, keyof SUploadSelfProps | 'fileList' | 'httpRequest' | 'beforeUpload'>>

export interface SRenderScope<Row extends SybzRecord = SybzRecord> {
  row: Row
  $index: number
  [key: string]: any
}

export type SRenderContext<
  Row extends SybzRecord = SybzRecord,
  Column = SybzRecord,
  Action = SybzRecord,
> = Partial<Row> & {
  row?: Row
  scope?: SRenderScope<Row>
  value?: any
  column?: Column
  action?: Action
  index?: number
  event?: Event
  item?: any
  label?: any
  [key: string]: any
}

export type SRenderFunction<Row extends SybzRecord = SybzRecord, Column = SybzRecord, Action = SybzRecord> = (
  context: SRenderContext<Row, Column, Action>,
) => VNodeChild

export interface SHtmlStringProps {
  /** 是否按 HTML 字符串渲染，默认 true，推荐使用 Element Plus 同名写法 */
  dangerouslyUseHTMLString?: boolean
}

/** 组件通用宽高属性，数字及数字字符串按 px 处理 */
export interface SWidthHeightProps {
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
}

/** 表单控件的错误显示方式：inline 显示在控件下方，toast 使用顶部 $toast */
export type SFieldErrorMode = 'inline' | 'toast'

/** 独立校验结果 */
export interface SFieldValidateResult {
  valid: boolean
  message: string
}

/**
 * s-field-group 字段分组：把独立使用的表单控件包在一起，用组件的 ref 一次校验、
 * 清除组内所有字段的校验状态，校验逻辑与 s-form 保持一致。
 */
export interface SFieldGroupProps {
  /** 组内字段校验失败时的提示文案；不传时按失败类型自动选择，传空字符串可关闭提示 */
  message?: string
  /** 是否在提示文案后追加失败字段标题，默认 false */
  detail?: boolean
  /** 校验失败时是否显示 $toast 提示，默认 true */
  showMessage?: boolean
}

/**
 * 表单控件的独立校验能力，规则写法与 s-form / el-form-item 的 rules 一致。
 * 在 s-form 内由 el-form-item 接管，组件自身不重复渲染星号和错误。
 */
export interface SFieldValidateProps {
  /**
   * 校验规则，写法同 s-form / el-form-item 的 rules；规则带 required: true 时显示红色星号。
   * trigger 默认 ['blur', 'change']，传 [] 表示只在手动 validate() 时校验。
   */
  rules?: SFormRule | SFormRule[]
  /** 错误显示方式，默认 inline；toast 使用顶部 $toast，且只在手动 validate() 时提示 */
  errorMode?: SFieldErrorMode
}

/** 说明提示图标及其 tooltip 的配置 */
export interface SFieldTipContentAttrs {
  /** 透传给说明图标的属性；可覆盖默认的 warning 图标、颜色和大小 */
  iconAttrs?: SIconProps & SybzRecord
  /** 透传给说明提示 tooltip 的属性，例如 placement、effect、width */
  tooltipAttrs?: SybzRecord
}

/** 说明提示的公共配置：content 控制文案，contentAttrs 控制图标和 tooltip */
export interface SFieldTipContentProps {
  /** 鼠标移入说明图标时显示的提示内容；默认空字符串，不显示图标 */
  content?: string
  /** 说明提示的图标和 tooltip 配置 */
  contentAttrs?: SFieldTipContentAttrs
}

/** 表单控件旁的说明提示图标，提示内容默认按白名单 HTML 渲染 */
export interface SFieldTipProps extends SHtmlStringProps, SFieldTipContentProps {}

/** 组件通用外观属性，由 useCommonProps 统一转换为样式和交互类名 */
export interface SCommonProps extends SWidthHeightProps {
  color?: string
  /** CSS background，支持纯色、渐变及其他合法背景值 */
  background?: string
  hoverAnimation?: boolean
}

export interface SBuildTimeProps {
  componentsLabel?: string
  utilsLabel?: string
  emptyText?: string
  inline?: boolean
}

export interface SButtonSelfProps extends SHtmlStringProps {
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
  tooltipAttrs?: SybzRecord
  /** 组件主题 */
  theme?: SybzComponentTheme
  /** 主题按钮变体 */
  variant?: '' | 'outline' | 'gradient'
  /** 按钮尺寸，默认 default；常规按钮高度依次为 20 / 24 / 32 / 40px */
  size?: SybzComponentSize | 'mini'
  /** 是否显示为圆角按钮；未设置时继承 Element Plus 配置 */
  round?: boolean
  /** 文字按钮是否常显背景，默认 false */
  bg?: boolean
  /** 自定义按钮颜色，自动计算交互色；文字色请使用 c */
  color?: string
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

export type SButtonProps = SButtonSelfProps & Partial<Omit<ButtonPropsPublic, keyof SButtonSelfProps | 'dark'>>

export type SButtonEmits = {
  click: (evt: MouseEvent) => boolean
}

export interface SDatePickerSelfProps extends SFieldTipProps, SFieldValidateProps {
  title?: string
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  /** 嵌在日期选择框上边框的标题，与左侧标题 title 区分；默认空字符串 */
  topTitle?: string
  /** 组件宽度，默认 300px；移动端未指定时默认 100% */
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  /** 是否仅允许选择当前日期或当前周期之后的值，并启用未来时间快捷项 */
  futureOnly?: boolean
  theme?: SybzComponentTheme
  shortcuts?: DatePickerPropsPublic['shortcuts'] | false
  compTitleStyle?: SybzRecord
}

export type SDatePickerProps = SDatePickerSelfProps &
  Omit<Partial<DatePickerPropsPublic>, keyof SDatePickerSelfProps | 'shortcuts'>

export interface SDescriptionsItemOption {
  [key: string]: any
  label?: string
  value?: any
  /** 当前描述项占用的列数；放不下当前行时会换行，并由上一项补齐剩余列 */
  column?: number
  /** 当前项是否完整显示文本；未设置时继承组件级 showAll */
  showAll?: boolean
  labelSlot?: string
  valueSlot?: string
  labelRender?: (context: SDescriptionsRenderContext) => VNodeChild
  render?: (context: SDescriptionsRenderContext) => VNodeChild
  filter?: (context: SDescriptionsFilterContext) => any
  attrs?: SybzRecord
  /** 单项 s-tooltip 属性；与组件级 tooltipAttrs 合并时单项配置优先 */
  tooltipAttrs?: SybzRecord
}

export interface SDescriptionsFilterContext {
  option: SDescriptionsItemOption
  index: number
  value: any
  label: any
}

export type SDescriptionsRenderContext = SDescriptionsFilterContext

export interface SDescriptionsOwnProps {
  options: SDescriptionsItemOption[]
  theme?: SybzComponentTheme
  /** 尺寸，控制描述项单元格内边距与字体大小 */
  size?: SybzComponentSize
  /** 每行描述项数量，默认 3；移动端未指定时默认 1 */
  column?: number
  width?: string | number | boolean
  w?: string | number | boolean
  labelWidth?: string | number
  showAll?: boolean
  label?: string
  value?: string
  customLabel?: (context: SDescriptionsRenderContext) => VNodeChild
  customValue?: (context: SDescriptionsRenderContext) => VNodeChild
  /** 所有标签和值的 s-tooltip 默认属性，可由单项 tooltipAttrs 覆盖 */
  tooltipAttrs?: SybzRecord
}

export type SDialogMode = 'dialog' | 'drawer'
export type SDialogSize = 'mini' | 'small' | 'default' | 'large'
export type SDialogVariant = 'default' | 'delete' | 'warning'
export type SDialogTheme = SybzComponentTheme | 'norm' | 'norm16' | 'simple'
export type SDialogHandler = string | ((...args: any[]) => any)

export type SDialogEmits = {
  'update:modelValue': [value: boolean]
  confirm: [event?: Event]
  cancel: [event?: Event]
  error: [error: unknown, action: 'confirm' | 'cancel']
  'update:fullscreen': [value: boolean]
  'update:minimized': [value: boolean]
}

export interface SDialogSelfProps extends SHtmlStringProps {
  /** 标题栏更多操作，支持原位最小化 / 全屏；默认 false，仅 dialog 模式 */
  headerActions?: boolean
  mode?: SDialogMode
  variant?: SDialogVariant
  target?: string
  title?: string
  subTitle?: string
  /** 主标题追加内容，支持 HTML / 组件标签，默认空字符串；append 插槽优先 */
  append?: string
  /** 标题栏右侧额外内容，位于关闭 / 窗口操作按钮左侧；支持 HTML / 组件标签，默认空字符串；extra 插槽优先 */
  extra?: string
  width?: string | number | boolean
  w?: string | number | boolean
  /** 整个弹窗或抽屉的高度，数字按 px 处理 */
  height?: string | number | boolean
  h?: string | number | boolean
  theme?: SDialogTheme
  /** 尺寸：mini / small / default / large，默认 default；mini 的底部按钮默认使用 small。drawer 模式下传其他宽度值按抽屉宽度处理 */
  size?: SDialogSize | (string & {}) | number
  /** 绑定取消按钮的方法；支持 Promise / thenable，执行期间取消按钮自动 loading */
  cancel?: (...args: any[]) => any
  cancelText?: string
  confirmText?: string
  showFooter?: boolean
  /** 底部左侧内容，保留默认取消 / 确认按钮；支持 HTML / 组件标签，默认空字符串；footerLeft 插槽优先 */
  footerLeft?: string
  showCancel?: boolean
  showConfirm?: boolean
  /** 关闭 Dialog 时销毁其中的内容；默认 true */
  destroyOnClose?: boolean
  confirmAttrs?: SybzRecord
  cancelAttrs?: SybzRecord
  enableConfirm?: boolean
  /** 绑定确认按钮的方法；支持 Promise / thenable，执行期间确认按钮自动 loading */
  confirm?: (...args: any[]) => any
  /** 是否在内容区域显示加载状态 */
  loading?: boolean
  /** 弹窗或抽屉内容区样式；例如 { padding: 0 } */
  bodyStyle?: import('vue').CSSProperties
  fillSlot?: boolean
  maximizeHeight?: boolean
  hideHeaderIcon?: boolean
  /** 是否使用主题色渐变标题栏；默认 false（白色） */
  headerGradient?: boolean
}

export type SDialogPanelProps = Partial<Omit<DialogPropsPublic & DrawerPropsPublic, keyof SDialogSelfProps>>

export type SDialogProps = SDialogSelfProps & SDialogPanelProps

/** 内部 el-input / el-autocomplete 的属性、事件及样式配置。 */
export type SInputAttrs = Partial<InstanceType<typeof ElInput>['$props']> & SybzStyleProps & SybzRecord

export interface SInputSelfProps extends SFieldTipProps, SFieldValidateProps {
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
  theme?: SybzComponentTheme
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
}

export interface SInputEmits {
  'update:modelValue': [value: any]
  /** 停止输入后触发；清空时立即触发 */
  'debounced-input': [value: any]
  /** 点击搜索按钮或按 Enter 时传入原始事件；清空时不传入事件 */
  search: [value: any, event?: MouseEvent | KeyboardEvent]
  /** Element Plus 清空事件；设置后覆盖默认的空值搜索 */
  clear: []
  /** 点击快速填充值时触发 */
  'quick-select': [value: any, option: SQuickFillOption, index: number]
}

export type SInputProps = SInputSelfProps & Partial<Omit<InputPropsPublic, keyof SInputSelfProps>>

/** 快速填充值配置 */
export interface SQuickFillOption {
  /** 展示文案，默认使用 value 的字符串形式 */
  label?: string | number
  value: any
  disabled?: boolean
  /** 选项图标，支持 SIconValue */
  icon?: SIconValue
  /** 透传给选项图标的属性，例如 size、color、type */
  iconAttrs?: SybzRecord
}

export type SQuickFillValue = string | number | SQuickFillOption

export interface SQuickFillProps {
  /** 输入区宽度，不包含标题、说明和快捷选项；默认自适应 */
  inputWidth?: string | number
  /** 快速填充的候选值，支持基础值或 { label, value, disabled, icon, iconAttrs }；支持长按连续触发，禁用方向键切换，不显示键盘焦点框 */
  quickOptions?: SQuickFillValue[]
  /** 快速填充组位置，默认 left */
  quickPosition?: 'left' | 'right' | 'top' | 'bottom'
  /** 透传给快速填充按钮组的属性；clearable 默认 true，可显式关闭 */
  quickAttrs?: SybzRecord
}

export interface SInputNumberSelfProps extends SFieldTipProps, SFieldValidateProps, SQuickFillProps {
  /** 绑定值 */
  modelValue?: number
  /** 同时设置 min 和 max 时默认循环；显式设置 loop 可覆盖 */
  loop?: boolean
  title?: string
  /** 嵌在输入框上边框的标题，与左侧前缀 title 区分；默认空字符串 */
  topTitle?: string
  compTitleStyle?: SybzRecord
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  theme?: SybzComponentTheme
  size?: SybzComponentSize
  subAttrs?: SybzRecord
}

export type SInputNumberProps = SInputNumberSelfProps &
  Partial<Omit<InputNumberPropsPublic, keyof SInputNumberSelfProps>>

export interface SInputNumberEmits {
  'update:modelValue': [value: number | undefined]
  'quick-select': [value: number | undefined, option: SQuickFillOption, index: number]
}

export interface SCheckboxOptionContext<Option = SybzRecord> {
  option: Option
  index: number
  value: unknown
}

export interface SCheckboxSelfProps<Option = SybzRecord> extends SFieldTipProps {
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
  customDisabled?: (context: SCheckboxOptionContext<Option>) => boolean
  customLabel?: (context: SCheckboxOptionContext<Option>) => any
  /** 单值设置水平间距（垂直间距为 8px）；数组按 [水平, 垂直] 设置 */
  gap?: SFlexGap
  theme?: SybzComponentTheme
  /** 尺寸；mini 为紧凑尺寸 */
  size?: SybzComponentSize | 'mini'
}

export interface SCheckboxEmits {
  'update:modelValue': [value: any[]]
  change: [value: any[]]
}

export type SCheckboxProps = SCheckboxSelfProps & Partial<Omit<CheckboxGroupPropsPublic, keyof SCheckboxSelfProps>>

export interface SClickOutsideProps {
  options?: SybzRecord
}

export interface SCompTitleProps {
  /** 标题文本，默认插槽优先；标题与插槽均为空时不渲染 */
  title?: string
  /** 标题左侧显示必填星号；默认 false */
  required?: boolean
  /** 标题样式：input 为输入框前缀，label 为普通控件标签；默认 input */
  type?: 'input' | 'label'
  compTitleStyle?: SybzRecord
  theme?: SybzComponentTheme
}

export interface SCardProps {
  modelValue?: boolean
  size?: SybzComponentSize | string | number
  height?: string | number | boolean
  h?: string | number | boolean
  title?: string
  subTitle?: string
  /** 主标题右侧的纯文本，样式与副标题一致 */
  append?: string
  extra?: string
  hoverAnimation?: boolean
  shadow?: 'always' | 'never' | 'hover'
  boxStyle?: SybzRecord
  headerStyle?: SybzRecord
  bodyStyle?: SybzRecord
  footerStyle?: SybzRecord
  transparent?: boolean
  border?: boolean
  mergeSections?: boolean
  scroll?: boolean
  square?: boolean
  collapsible?: boolean
  collapseTrigger?: 'icon' | 'header'
  theme?: SybzComponentTheme
}

export interface SChartProps {
  width?: string | boolean
  w?: string | boolean
  height?: string | boolean
  h?: string | boolean
  id?: string
  option: SybzRecord
  theme?: string
  isEmpty?: boolean | ((options: SybzRecord) => boolean)
  description?: string
}

export type SFlexDirection = 'row' | 'row-reverse' | 'column' | 'column-reverse'
export type SFlexWrap = 'nowrap' | 'wrap' | 'wrap-reverse'
export type SFlexJustify = 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'space-evenly' | 'normal'
export type SFlexAlign = 'start' | 'end' | 'center' | 'baseline' | 'stretch' | 'normal'
export type SFlexAlignContent =
  | 'start'
  | 'end'
  | 'center'
  | 'stretch'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'normal'
export type SFlexGapValue = boolean | SybzComponentSize | string | number
export type SFlexGap = SFlexGapValue | [SFlexGapValue, SFlexGapValue]

export interface SFlexProps {
  /** 等价于 align="start"；完整属性优先，默认 false */
  as?: boolean
  /** 等价于 align="end"；完整属性优先，默认 false */
  ae?: boolean
  /** 等价于 align="center"；完整属性优先，默认 false */
  ac?: boolean
  /** 等价于 align="baseline"；完整属性优先，默认 false */
  ab?: boolean
  /** 等价于 align="stretch"；完整属性优先，默认 false */
  ast?: boolean
  /** 等价于 align="normal"；完整属性优先，默认 false */
  an?: boolean
  /** 等价于 justify="start"；完整属性优先，默认 false */
  js?: boolean
  /** 等价于 justify="end"；完整属性优先，默认 false */
  je?: boolean
  /** 等价于 justify="center"；完整属性优先，默认 false */
  jc?: boolean
  /** 等价于 justify="space-between"；完整属性优先，默认 false */
  jsb?: boolean
  /** 等价于 justify="space-around"；完整属性优先，默认 false */
  jsa?: boolean
  /** 等价于 justify="space-evenly"；完整属性优先，默认 false */
  jse?: boolean
  /** 等价于 justify="normal"；完整属性优先，默认 false */
  jn?: boolean
  /** 等价于 alignContent="start"；完整属性优先，默认 false */
  acs?: boolean
  /** 等价于 alignContent="end"；完整属性优先，默认 false */
  ace?: boolean
  /** 等价于 alignContent="center"；完整属性优先，默认 false */
  acc?: boolean
  /** 等价于 alignContent="stretch"；完整属性优先，默认 false */
  acst?: boolean
  /** 等价于 alignContent="space-between"；完整属性优先，默认 false */
  acsb?: boolean
  /** 等价于 alignContent="space-around"；完整属性优先，默认 false */
  acsa?: boolean
  /** 等价于 alignContent="space-evenly"；完整属性优先，默认 false */
  acse?: boolean
  /** 等价于 alignContent="normal"；完整属性优先，默认 false */
  acn?: boolean
  direction?: SFlexDirection
  /** 简写：true 等价于 direction="column"；未显式设置 direction 时生效 */
  column?: boolean
  /** 是否换行；true 等价于 wrap，false 等价于 nowrap */
  wrap?: boolean | SFlexWrap
  justify?: SFlexJustify
  align?: SFlexAlign
  alignContent?: SFlexAlignContent
  inline?: boolean
  flex?: string
  /** 子元素间距；单值同时控制 x/y，数组 [x, y] 分别控制水平/垂直间距；裸写或 true 等价于 small */
  gap?: SFlexGap
  component?: string | Component
}

export interface SEmptySelfProps {
  title?: string
  subTitle?: string
  theme?: SybzComponentTheme
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  imgAttrs?: SybzRecord
  src?: string
}

export type SEmptyProps = SEmptySelfProps & Partial<Omit<EmptyPropsPublic, keyof SEmptySelfProps | 'description'>>

export interface SFormContext {
  option: SFormFieldItem | SFormTitleItem
  model: SybzRecord
  value: any
  prop?: string
  index: number
  formRef?: any
  getValue: (prop: string) => any
  setValue: (prop: string, value: any) => void
  setFieldValue: (value: any) => void
}

export type SFormDynamic<T> = T | ((context: SFormContext) => T)

export type SFormEventHandler = (value: any, context: SFormContext, ...args: any[]) => void

export type SFormRender = (context: SFormContext) => VNodeChild

export interface SFormRule {
  [key: string]: any
  message?: string
  trigger?: string | string[]
  validator?: any
}

export interface SFormFieldItem {
  [key: string]: any
  /** 表单有固定高度时，让最后一个可见字段占满剩余高度；默认 false */
  grow?: boolean
  /** 透传给表单控件的属性，支持函数动态返回 */
  attrs?: SFormDynamic<SybzRecord>
  /** attrs 的兼容别名，优先级低于 attrs */
  bind?: SFormDynamic<SybzRecord>
  /** attrs 的语义化别名，优先级介于 bind 和 attrs 之间 */
  componentProps?: SFormDynamic<SybzRecord>
  column?: SFormProps['column']
  /** 是否显示 tooltip 复制图标；默认 false，传字符串时复制指定文本。 */
  copy?: boolean | string
  comp?: string | Component
  /** 默认值别名，只有 model 对应路径不存在时才写入 */
  default?: any
  /** 默认值，只有 model 对应路径不存在时才写入 */
  defaultValue?: any
  directives?: SybzRecord
  /** formItemAttrs 的兼容别名 */
  formAttrs?: SFormDynamic<SybzRecord>
  /** 透传给 el-form-item 的属性，支持函数动态返回 */
  formItemAttrs?: SFormDynamic<SybzRecord>
  /** 展示到控件前的值格式化 */
  formatValue?: (value: any, context: SFormContext) => any
  imgAttrs?: SybzRecord
  isShow?: SFormDynamic<boolean>
  label?: string
  /** 标签下方的副文本，支持函数动态返回 */
  subLabel?: SFormDynamic<string>
  /** 自定义标签渲染，可与 tooltip 同时使用。 */
  labelRender?: SFormRender
  labelSlotName?: string
  /** 标签右侧提示图标的悬浮内容，支持函数动态返回，可与 labelRender 或标签插槽同时使用。 */
  tooltip?: SFormDynamic<string>
  /** 透传给提示图标及 Tooltip 的属性，支持 dangerouslyUseHTMLString，默认 true */
  tooltipAttrs?: SFormDynamic<SybzRecord>
  modelEvent?: string
  modelProp?: string
  /** 写入 model 前的值转换 */
  normalize?: (value: any, context: SFormContext) => any
  /** 提交/校验前是否去除前后空格，默认跟随 s-form.trim，可覆盖表单级配置 */
  trim?: boolean
  onChange?: SFormEventHandler
  onUpdate?: SFormEventHandler
  placeholder?: string
  prop?: string
  /** 自定义事件，key 可以是 change / blur / update:modelValue / onChange */
  events?: Record<string, SFormEventHandler>
  render?: SFormRender
  /** 传给当前控件的具名插槽；值可为静态文本或返回插槽内容的函数 */
  slots?: Record<string, string | number | ((context: SFormContext) => VNodeChild)>
  required?: boolean | string
  rules?: SFormDynamic<SFormRule | SFormRule[]>
  slotName?: string
  /** normalize 的兼容别名 */
  transform?: (value: any, context: SFormContext) => any
  useSlot?: boolean
  /** 自定义控件的值属性名，等价于 modelProp */
  valueProp?: string
}

export interface SFormTitleItem extends Omit<
  SFormFieldItem,
  'attrs' | 'comp' | 'column' | 'formItemAttrs' | 'placeholder' | 'rules'
> {
  type: 'title'
  title?: string
  subTitle?: string
  attrs?: SFormDynamic<Partial<STitleProps> & SybzRecord>
  titleSlotName?: string
}

export type SFormFieldList = Array<SFormFieldItem | SFormTitleItem> | Record<string, SFormFieldItem | SFormTitleItem>

export interface SFormProps {
  fieldList: SFormFieldList
  model: SybzRecord
  theme?: SybzComponentTheme
  /** showFooter 的别名，设置后优先级更高 */
  footer?: boolean
  showFooter?: boolean
  column?: 1 | 2 | 3 | 4 | 5 | 6
  /** 多列表单项左右间距，仅 column > 1 时生效，默认 16px */
  gap?: string | number
  align?: 'center' | 'top' | 'flex-end'
  /** 是否自动把 defaultValue/default 初始化到 model 中 */
  autoSetDefaultValue?: boolean
  /** 是否自动去除字符串字段值的前后空格，字段 normalize/transform 优先级更高 */
  trim?: boolean
  /** 所有 schema 控件的默认透传属性 */
  componentDefaults?: SybzRecord
}

export interface SFunctionSourceCodeProps {
  functionName?: string
}

export interface SMarkdownProps extends Omit<Partial<EditorProps>, 'modelValue' | 'sanitize'> {
  /** 通过 v-model 绑定的 Markdown 或 HTML 源文本，优先级高于 source */
  modelValue?: string
  /** Markdown 或 HTML 源文本，默认值：'' */
  source?: string
  /** 是否显示编辑区并实时预览，默认值：false */
  editable?: boolean
  /** 源文本的解析模式，HTML 模式会跳过 Markdown 解析，默认值：'markdown' */
  contentType?: 'markdown' | 'html'
  /** 是否允许渲染 Markdown 源文本中的原始 HTML，默认值：true */
  allowHtml?: boolean
  /** 预览模式是否使用 DOMPurify；编辑模式下可传入 md-editor-v3 的 HTML 过滤函数，默认值：true */
  sanitize?: boolean | ((html: string) => string)
  /** 是否将源文本中的换行转换为 `<br>`，默认值：false */
  breaks?: boolean
  /** 是否自动识别文本中的链接，默认值：true */
  linkify?: boolean
  /** 是否启用语言中立的排版替换，默认值：true */
  typographer?: boolean
  /** 是否对带语言标识的代码块进行语法高亮，默认值：true */
  highlight?: boolean
  /** 是否在代码块中显示复制按钮，默认值：true */
  copyCode?: boolean
  /** 是否渲染 mermaid 代码块，默认值：true */
  mermaid?: boolean
  /** 是否渲染数学公式，默认值：true */
  math?: boolean
  /** 是否为标题生成锚点并收集标题目录，默认值：true */
  headingAnchors?: boolean
  /** 是否在新窗口打开 HTTP(S) 链接，默认值：true */
  externalLinks?: boolean
  /** 相对链接和图片地址的解析基准地址，默认值：'' */
  baseUrl?: string
  /** 是否对图片启用原生懒加载，默认值：true */
  imageLazy?: boolean
  /** 是否允许点击图片打开全屏预览，默认值：true */
  imagePreview?: boolean
  /** Markdown 内容为空时显示的文本，默认值：'' */
  emptyText?: string
}

export type SIconSpin =
  | boolean
  | number
  | {
      /** 每圈耗时（毫秒），默认 2000 */
      duration?: number
      /** 旋转方向，默认 normal */
      direction?: 'normal' | 'reverse'
      /** 动画速度曲线，默认 linear */
      timingFunction?: string
    }

export interface SIconProps extends SHtmlStringProps {
  /** 无限旋转：true 使用 2000ms，数字为每圈毫秒数，也可配置对象；默认 false */
  spin?: SIconSpin
  /** 图标；支持 Vue 组件、Element Plus 图标名、Iconify 名称和在线图片 URL，业务图标推荐使用 Tabler，例如 `tabler:home` */
  icon?: SIconValue
  /** 语义色（如 warning / primary）或 CSS 颜色，优先于 type */
  color?: string
  size?: string | number
  /** 容器宽度，数字自动补 px；默认未设置，仅设置宽度时高度与宽度一致 */
  width?: string | number | boolean
  w?: string | number | boolean
  /** 容器高度，数字自动补 px；默认未设置，仅设置高度时宽度与高度一致；100% 需要父容器具有可解析的高度 */
  height?: string | number | boolean
  h?: string | number | boolean
  /** 鼠标指针样式，支持任意 CSS cursor 值；默认值：pointer */
  cursor?: SIconCursor
  /** 鼠标移入时是否启用轻微上浮动画；默认值：false */
  hoverAnimation?: boolean
  /** 点击预览图片或 SVG 图标；默认 false */
  preview?: boolean
  /** 鼠标移入高亮：默认色矢量图标线条变主题主色，语义色图标和图片 / Emoji 同色系加深；默认值：false */
  highlight?: boolean
  /** 链接图标的鼠标移入配色，与 s-button link 一致；默认值：false */
  link?: boolean
  /** 链接地址；设置后图标可直接跳转，默认值：'' */
  href?: string
  /** 链接打开方式，默认值：_self */
  target?: '_blank' | '_parent' | '_self' | '_top'
  /** 阴影显示时机，语义同 s-card；默认值：never */
  shadow?: 'always' | 'never' | 'hover'
  /** 图标旋转角度，数字及数字字符串按 deg 处理 */
  rotate?: string | number
  disabled?: boolean
  theme?: SybzComponentTheme
  /** 图标来源；默认值：auto，可自动识别在线图片 URL 和 Iconify 名称 */
  source?: SIconSource
  /** 图标语义类型；默认值：undefined */
  type?: SIconType
  /** 图标视觉样式；默认值：plain */
  variant?: SIconVariant
  /** 透传给当前图标来源对应的内部节点；默认插槽内容由调用方自行设置属性 */
  attrs?: SybzRecord
  /** 透传给内部 tooltip 的属性，例如 showAfter、placement、effect；默认 {} */
  tooltipAttrs?: SybzRecord
}

export interface SImageSelfProps {
  /** 图片地址；相对路径会通过 resolver 或 basePath 解析 */
  src?: string
  /** 图片宽度，数字自动补 px */
  width?: string | number | boolean
  w?: string | number | boolean
  /** 图片高度，数字自动补 px */
  height?: string | number | boolean
  h?: string | number | boolean
  /** 相对图片的公共基础路径 */
  basePath?: string
  /** 源码资源解析函数，通常由 createImageResolver 创建 */
  resolver?: SImageSrcResolver
  /** 是否直接使用当前 src 开启单图预览 */
  preview?: boolean
  /** 是否在图片预览工具栏显示下载按钮 */
  download?: boolean
  /** 下载文件名；默认从预览图片地址推断 */
  downloadFileName?: string
  /** 图片预览地址列表，相对路径同样会被解析 */
  previewSrcList?: string[]
}

export type SImageProps = SImageSelfProps & Partial<Omit<ImagePropsPublic, keyof SImageSelfProps>>

export type SImageEmits = {
  load: (evt: Event) => boolean
  error: (evt: Event) => boolean
  switch: (index: number) => boolean
  close: () => boolean
  show: () => boolean
}

export type SItemAlign = 'start' | 'center' | 'end' | 'stretch'
export type SItemExtraPlacement = 'header' | 'side' | 'bottom'
export type SItemStyleKey =
  | 'root'
  | 'row'
  | 'main'
  | 'prefix'
  | 'content'
  | 'header'
  | 'title'
  | 'subTitle'
  | 'body'
  | 'extra'
  | 'actions'
export type SItemStyles = Partial<Record<SItemStyleKey, CSSProperties>>
export type SItemTooltipAttrs = STooltipProps & SybzRecord

export interface SItemProps extends SCommonProps {
  /** 主标题 */
  title?: string | number
  /** 副标题 */
  subTitle?: string | number
  /** 扩展区域的简单文本 */
  extra?: string | number
  /** 左侧图片地址 */
  src?: string
  /** 预设内边距尺寸，也可直接传 CSS 尺寸 */
  size?: SybzComponentSize | string | number
  /** 内容内边距，优先级高于 size */
  padding?: string | number
  /** 前缀、主内容和标题右侧区域之间的间距 */
  gap?: string | number
  /** 标题、副标题、正文及操作项之间的间距 */
  contentGap?: string | number
  /** 前缀与主内容在交叉轴上的对齐方式 */
  align?: SItemAlign
  /** clickable 状态下的悬停背景色 */
  hoverBackground?: string
  /** 是否显示默认边框，或直接传入完整 CSS border；默认 true */
  border?: boolean | string
  borderRadius?: string | number
  /** 是否显示底部分割线 */
  divider?: boolean
  /** 标题的 s-tooltip 属性；lineClamp 默认 1，0 表示自然展开；标题插槽仅使用 lineClamp */
  titleAttrs?: SItemTooltipAttrs
  /** 副标题的 s-tooltip 属性；lineClamp 默认 1，0 表示自然展开；副标题插槽仅使用 lineClamp */
  subTitleAttrs?: SItemTooltipAttrs
  /** extra/actions 区域的位置 */
  extraPlacement?: SItemExtraPlacement
  /** side 模式下 extra/actions 的垂直对齐方式 */
  extraAlign?: SItemAlign
  /** 各语义区域的内联样式 */
  styles?: SItemStyles
  clickable?: boolean
  disabled?: boolean
  theme?: SybzComponentTheme
  shadow?: 'always' | 'never' | 'hover'
}

export interface SWrapperProps {
  /** 容器宽度，支持数字、px、百分比等，默认空字符串 */
  width?: string | number | boolean
  w?: string | number | boolean
  /** 容器高度，支持数字、px、百分比等；百分比需要父容器具有明确高度，默认空字符串 */
  height?: string | number | boolean
  h?: string | number | boolean
  gap?: string | number
  column?: number | null
  minWidth?: string | number
}

/** 标签值：字符串、数字，或 isComplex 模式下的对象 */
export type SInputTagsValue = string | number | SybzRecord

export interface SInputTagsProps {
  /** 标签数组，支持字符串或对象数组；默认 [] */
  modelValue?: SInputTagsValue[]
  /** 分隔符正则：输入或粘贴时按它切分成多个标签，也可传正则字符串；传 false 关闭自动分割 */
  splitRegExp?: RegExp | string | false
  /** 单个标签的校验正则，校验失败时提示 message */
  regexp?: RegExp
  /** 校验失败提示文案，默认 输入有误 */
  message?: string
  /** 是否允许重复标签，默认 false */
  allowDuplicate?: boolean
  /** 最多允许的标签数量，0 表示不限制，默认 0；max > 0 时优先于 maxCount */
  max?: number
  /** 兼容旧写法的最大标签数量，max 未设置或为 0 时生效，默认 0 */
  maxCount?: number
  /** 是否按对象数组处理，新增标签时写入 { name }；对象项 isDelete 为 0 时不可删除；默认 false */
  isComplex?: boolean
  /** 透传给内部 s-input 的属性，默认 {} */
  inputAttrs?: SybzRecord
  /** 透传给每个标签 s-tag 的属性，如 type / effect / size / round / theme，默认 {} */
  tagAttrs?: SybzRecord
  /** 输入框占位文案，默认 输入后回车 */
  placeholder?: string
  /** 是否只显示一行：默认 true，超出时左右滚动；false 时自动换行、高度随标签数量变化 */
  singleLine?: boolean
  /** 是否禁用，默认 false */
  disabled?: boolean
  /** 是否显示一键清空按钮，默认 true */
  clearable?: boolean
}

export interface SInputTagsEmits {
  'update:modelValue': [value: SInputTagsValue[]]
  /** 标签变化后触发，包含新增、删除和清空 */
  change: [value: SInputTagsValue[]]
  /** 新增标签时触发，多标签分割时每个标签触发一次 */
  add: [value: SInputTagsValue]
  /** 删除标签时触发 */
  remove: [value: SInputTagsValue, index: number]
  /** 点击一键清空时触发 */
  clear: []
}

export type SRadioItemType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface SRadioItem {
  value: string | number | boolean
  label: string | number | boolean
  slot?: string
  disabled?: boolean
  class?: string | string[] | Record<string, boolean>
  style?: CSSProperties
  /** button 模式下当前项的语义类型 */
  type?: SRadioItemType
  /** button 模式下当前项选中时的背景色 */
  color?: string
  /** 选项图标，支持 SIconValue */
  icon?: SIconValue
  /** 透传给选项图标的属性，例如 size、color、type */
  iconAttrs?: SybzRecord
  [key: string]: any
}

export type SRadioOption = SRadioItem | string | number | boolean

export interface SRadioOptionContext<Option = SRadioItem> {
  option: Option
  index: number
  value: unknown
}

export interface SRadioSelfProps<Option = SRadioItem> extends SFieldTipProps {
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
  theme?: SybzComponentTheme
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
  customLabel?: (context: SRadioOptionContext<Option>) => any
  customDisabled?: (context: SRadioOptionContext<Option>) => boolean
}

export type SRadioProps = SRadioSelfProps & Partial<Omit<RadioGroupPropsPublic, keyof SRadioSelfProps>>

export interface SSelectOptionContext<Option = SybzRecord> {
  option: Option
  index: number
  value: unknown
}

export interface SSelectChangeContext<Option = SybzRecord, Value = unknown, Label = unknown> {
  value: Value | Value[] | undefined
  label: Label | Label[] | undefined
  option: Option | Option[] | undefined
  index: number | number[] | undefined
}

export interface SSelectSelfProps<Option = SybzRecord> extends SFieldTipProps, SFieldValidateProps, SQuickFillProps {
  modelValue?: any[] | string | number
  /** 仅在左侧显示必填星号；默认 false，不触发校验 */
  required?: boolean
  value?: string
  label?: string | string[]
  options?: any[]
  type?: '' | 'simple'
  /** 基础类型选项简写，等价于 type="simple"；可与 multiple 同时使用 */
  simple?: boolean
  multiple?: boolean
  /** 是否显示选择框加载图标及下拉层加载提示，并禁用快速选择；默认 false */
  loading?: boolean
  showAll?: boolean
  showPrefix?: boolean
  /** 是否显示上下快速切换按钮，默认 true；移动端未指定时默认 false，空选项时仍显示 */
  showQuick?: boolean
  size?: SybzComponentSize
  theme?: SybzComponentTheme
  title?: string
  /** 嵌在选择框上边框的标题，与左侧前缀 title 区分；默认空字符串 */
  topTitle?: string
  compTitleStyle?: SybzRecord
  connect?: string
  customLabel?: (context: SSelectOptionContext<Option>) => any
  width?: string | number | boolean
  w?: string | number | boolean
  /** 组件高度，支持数字、px、百分比等；百分比需要父容器具有可计算的高度，默认空字符串 */
  height?: string | number | boolean
  h?: string | number | boolean
  /** 选项为空时的占位文案，默认 暂无数据 */
  emptyPlaceholder?: string
  disPlaceholder?: string
  customDisabled?: (context: SSelectOptionContext<Option>) => boolean
  url?: string | ((...args: any[]) => any)
  urlParams?: SybzRecord
  optionsExpression?: string
  emptyColor?: boolean
  showTooltip?: boolean
  /** 选中项溢出提示的 tooltip 属性 */
  tooltipAttrs?: SybzRecord
  /** 下拉展开触发方式：click 点击展开，hover 鼠标移入展开、移出收起，focus 聚焦时展开；默认 click */
  trigger?: 'click' | 'hover' | 'focus'
}

export type SSelectProps = SSelectSelfProps & Partial<Omit<SelectPropsPublic, keyof SSelectSelfProps>>

export interface SSelectEmits {
  'update:modelValue': [value: unknown]
  change: [value: unknown]
  changeSelect: [context: SSelectChangeContext]
  'quick-select': [value: unknown, option: SQuickFillOption, index: number]
}

export interface SSwitchSelfProps {
  /** 开关左侧标题，默认无标题 */
  title?: string
  /** 左侧标题前显示必填星号；默认 false */
  required?: boolean
  /** 标题文字的自定义样式 */
  compTitleStyle?: SybzRecord
  theme?: SybzComponentTheme
  beforeChange?: (...args: any[]) => any
  width?: string | number | boolean
  w?: string | number | boolean
}

export type SSwitchProps = SSwitchSelfProps & Partial<Omit<SwitchPropsPublic, keyof SSwitchSelfProps>>

export interface SProgressSelfProps {
  percentage: number
  animationTime?: number
  isAnimation?: boolean
  customColor?: boolean
}

export type SProgressProps = SProgressSelfProps & Partial<Omit<ProgressPropsPublic, keyof SProgressSelfProps>>

export interface SPaginationSelfProps {
  /** 当前页码；默认值：1 */
  currentPage?: number
  /** 数据总条数；默认值：0 */
  total?: number
  /** 每页条数，用于根据 total 计算总页数；默认值：10 */
  pageSize?: number
  /** 页码按钮数量；默认值：7，移动端默认 5 */
  pagerCount?: number
  /** 主题；默认值：default */
  theme?: SybzComponentTheme
  /** 是否使用带背景色的分页按钮；默认值：true */
  background?: boolean
  /** 是否禁用；默认值：false */
  disabled?: boolean
  /** 是否显示总条数；默认值：true */
  showTotal?: boolean
  /** 是否显示手动跳页；默认值：true，移动端默认 false */
  showJumper?: boolean
  /** 是否显示每页条数选择器；默认值：true，移动端默认 false */
  showSizes?: boolean
  /** 每页条数选择器的选项；默认值：[10, 20, 30, 50] */
  pageSizes?: number[]
  /** 只有一页时是否隐藏分页器；默认值：false */
  hideOnSinglePage?: boolean
  /** 总数前缀文本；默认值：共 */
  totalText?: string
  /** 跳页前缀文本；默认值：跳至 */
  jumpText?: string
  /** 跳页后缀文本；默认值：页 */
  pageText?: string
  /** 分页尺寸；默认值：default */
  size?: SybzComponentSize
}

export type SPaginationProps = SPaginationSelfProps &
  Partial<Omit<PaginationPropsPublic, keyof SPaginationSelfProps | 'pageCount' | 'layout'>>

export type SPaginationEmits = {
  'update:currentPage': [page: number]
  'update:pageSize': [pageSize: number]
  change: [page: number]
  'size-change': [pageSize: number]
  jump: [page: number]
  'prev-click': [page: number]
  'next-click': [page: number]
}

export type SPopconfirmButtonType = NonNullable<ButtonPropsPublic['type']>

export interface SPopoverConfirmSelfProps extends SHtmlStringProps {
  title?: string
  width?: string | number | boolean
  w?: string | number | boolean
  /** 弹层最小宽度，数字自动补 px；默认未设置 */
  minw?: string | number
  /** 弹层高度，数字自动补 px */
  height?: string | number | boolean
  /** height 的简写 */
  h?: string | number | boolean
  content?: string
  reConfirm?: boolean
  theme?: SybzComponentTheme
  disabled?: boolean
  /** 语义样式；默认值：default */
  variant?: SDialogVariant
  /** 删除场景中要操作的目标名称 */
  target?: string | number
  /** 确认按钮文字；默认值：确定 */
  confirmButtonText?: string
  /** 取消按钮文字；默认值：取消 */
  cancelButtonText?: string
  /** 确认按钮类型；默认值：primary */
  confirmButtonType?: SPopconfirmButtonType
  /** 取消按钮类型；默认值：info */
  cancelButtonType?: SPopconfirmButtonType
}

export type SPopconfirmProps = SPopoverConfirmSelfProps &
  Partial<Omit<PopoverPropsPublic, keyof SPopoverConfirmSelfProps>>

export type SplitPaneDirection = 'vertical' | 'horizontal'

export interface SplitPaneSetting {
  minPercent?: number
  defaultPercent?: number
  split?: SplitPaneDirection
}

export interface SSplitPaneProps {
  splitSet?: SplitPaneSetting
  split?: SplitPaneDirection
  minPercent?: number
  defaultPercent?: number
  resizerSize?: string | number
  resetOnClick?: boolean
  modelValue?: number
}

export interface SSvgProps {
  prefix?: string
  icon: string
  color?: string
  customStyle?: SybzRecord
  size?: string | number
}

export type SMenuIcon = string | Component
export interface SMenuItemDetail {
  tag?: string
  title?: string
  description?: string
}
export interface SMenuHeaderConfig {
  title: string
  subtitle?: string
  icon?: SMenuIcon
}
export interface SMenuFooterConfig {
  title: string
  subtitle?: string
  avatar?: string
}
export interface SMenuItem {
  index?: string
  path?: string
  title?: string
  icon?: SMenuIcon
  type?: 'item' | 'group'
  tag?: string
  tagColor?: string
  suffixIcon?: SMenuIcon
  detail?: SMenuItemDetail
  children?: SMenuItem[]
  disabled?: boolean
  route?: SybzRecord
  [key: string]: any
}
export interface SMenuFieldNames {
  index?: string
  path?: string
  title?: string
  icon?: string
  children?: string
  disabled?: string
  route?: string
}
export interface SMenuSelfProps {
  modelValue?: string
  options?: SMenuItem[]
  fieldNames?: SMenuFieldNames
  router?: boolean
  defaultOpenAll?: boolean
  defaultOpeneds?: string[]
  /** 展开后的菜单宽度，默认 256px；移动端未指定时默认 100% */
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  backgroundColor?: string
  textColor?: string
  activeTextColor?: string
  collapse?: boolean
  variant?: 'dark' | 'light'
  theme?: SybzComponentTheme
  header?: SMenuHeaderConfig
  /** @deprecated 请使用 header */
  headerConfig?: SMenuHeaderConfig
  footer?: SMenuFooterConfig
}
export type SMenuProps = SMenuSelfProps & Partial<Omit<MenuProps, keyof SMenuSelfProps>>

export interface SDocumentPreviewSelfProps {
  src: string
  type?: 'auto' | 'pdf' | 'word' | 'excel'
  height?: string | number | boolean
  h?: string | number | boolean
  width?: string | number | boolean
  w?: string | number | boolean
  download?: boolean
}

export interface STabsSelfProps {
  modelValue?: string | number | boolean | null
  options?: any[]
  label?: string
  value?: string
  subAttrs?: SybzRecord
  trigger?: 'click' | 'hover'
  type?: '' | 'capsule' | 'capsule-theme' | TabsPropsPublic['type']
  theme?: SybzComponentTheme
  size?: 'mini' | 'small' | 'default' | 'large'
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  headerMargin?: string | number
  /** 页签头部右侧内容；extra 插槽优先 */
  extra?: string | number
}

export type STabsProps = STabsSelfProps & Partial<Omit<TabsPropsPublic, keyof STabsSelfProps>>

export interface STagSelfProps extends SCommonProps {
  options?: any[]
  value?: string | number
  primary?: string | number | boolean | any[]
  warning?: string | number | boolean | any[]
  danger?: string | number | boolean | any[]
  info?: string | number | boolean | any[]
  other?: string
  type?: TagPropsPublic['type']
  theme?: SybzComponentTheme
  /** 标签尺寸，mini 为 16px 高的紧凑标签，默认 default */
  size?: SybzComponentSize | 'mini'
  config?: SybzRecord
  /** 透传给内部 s-tooltip 的属性，优先于溢出提示默认配置 */
  tooltipAttrs?: STooltipProps & SybzRecord
}

export type STagProps = STagSelfProps & Partial<Omit<TagPropsPublic, keyof STagSelfProps>>

export interface STestProps {
  label?: string
  prefix?: string
}

export interface STitleProps extends SFieldTipContentProps {
  /** 主标题文本；默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true），title 插槽优先 */
  title?: string
  /** 左侧图标，写法与 s-icon 的 icon 属性一致；设置后自动隐藏左侧竖条 */
  icon?: SIconValue
  /** 透传给左侧 s-icon 的属性，可覆盖 icon、默认 size 和 cursor */
  iconAttrs?: SIconProps & SybzRecord
  extra?: string
  /** 主标题右侧追加内容，默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true）；append 插槽优先，默认空字符串 */
  append?: string
  /** 追加内容的 DOM 属性；fontSize 支持数字或 CSS 长度，也支持 style */
  appendAttrs?: SybzRecord & { fontSize?: string | number }
  size?: SybzComponentSize
  fs?: number | SybzComponentSize | `${number}px`
  /** 副标题内容；默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true） */
  subTitle?: string
  /** 副标题 DOM 属性；fontSize 可直接传数字或 CSS 长度，亦支持 style */
  subTitleAttrs?: SybzRecord & { fontSize?: string | number }
  showTooltip?: boolean
  /** 标题溢出提示的 tooltip 属性 */
  tooltipAttrs?: SybzRecord
  /** 是否把 title / append / subTitle 中的字符串作为富文本渲染（含白名单 HTML 和任意已全局注册的组件）；默认 true，设为 false 时按纯文本输出 */
  dangerouslyUseHTMLString?: boolean
  inner?: boolean
  gap?: string | number
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  type?: '' | 'simple' | 'icon' | 'form'
  theme?: SybzComponentTheme
  tag?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

export interface STooltipSelfProps extends SHtmlStringProps {
  width?: string | boolean
  w?: string | boolean
  lineClamp?: string | number
  showSlot?: boolean
  effect?: string
  /** 鼠标移入后延迟显示 tooltip 的时间，单位毫秒，默认值：0 */
  showAfter?: number
}

export type STooltipProps = STooltipSelfProps & Partial<Omit<ElTooltipPropsPublic, keyof STooltipSelfProps>>

export interface SDrawerSelfProps {
  confirmText?: string
  cancelText?: string
  showFooter?: boolean
  showConfirm?: boolean
  showCancel?: boolean
  wrapperClosable?: boolean
  confirmAttrs?: SybzRecord
  cancelAttrs?: SybzRecord
  detailAttrs?: SybzRecord
  type?: '' | 'detail'
}

export type SDrawerProps = SDrawerSelfProps & Partial<Omit<DrawerPropsPublic, keyof SDrawerSelfProps>>

export type SDescriptionsProps = SDescriptionsOwnProps &
  Partial<Omit<DescriptionPropsPublic, keyof SDescriptionsOwnProps>>

export interface SRowSelfProps {
  col?: number | number[]
  gap?: string | number
  gutter?: string | number
  justify?: RowPropsPublic['justify']
  align?: RowPropsPublic['align']
  colAttrs?: SybzRecord
}

export type SRowProps = SRowSelfProps & Partial<Omit<RowPropsPublic, keyof SRowSelfProps>>

export type SWarningType = 'primary' | 'success' | 'info' | 'simple' | 'warning' | 'danger'
export type SWarningSize = 'mini' | 'small' | 'default' | 'large'

export interface SWarningProps extends SHtmlStringProps {
  /** 正文内容；默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true） */
  content?: string
  /** 标题内容；默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true），title 插槽优先 */
  title?: string
  /** 标题右侧内容，默认解析白名单 HTML 和任意已全局注册的组件（dangerouslyUseHTMLString 默认 true）；extra 插槽优先，默认空字符串 */
  extra?: string
  theme?: SybzComponentTheme
  type?: SWarningType
  /** true 使用默认图标，false 隐藏，或直接传图标名称 / 组件 */
  icon?: boolean | SIconValue
  size?: SWarningSize
  customStyle?: SybzRecord
  /** 图标配置；color 优先于图标 type 和提示类型 */
  iconAttrs?: SIconProps & SybzRecord
}
