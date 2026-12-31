import type {
  STableButton as STableButtonType,
  STableColumn as STableColumnType,
  STablePageAttrs as STablePageAttrsType,
  STableProps as STablePropsType,
  TableCellContext as TableCellContextType,
  TableCallbackContext as TableCallbackContextType,
  TableColumnList as TableColumnListType,
  TableFilterContext as TableFilterContextType,
  TableFilter as TableFilterType,
  TableModelValue as TableModelValueType,
  TablePageChangePayload as TablePageChangePayloadType,
  TableSelectionType as TableSelectionTypeType,
} from './types/table'
import type { AllowedComponentProps, ComponentCustomProps, VNodeProps } from 'vue'

type ComponentInstance<T> = T extends new (...args: any[]) => infer R ? R : never
type JSXComponentProps<Props> = Props & VNodeProps & AllowedComponentProps & ComponentCustomProps & { children?: any }

declare global {
  type TableBtnItem = STableButtonType
  type TableColumnItem = STableColumnType
  type TableColumnList = TableColumnListType
  type TableCellContext = TableCellContextType
  type TableCallbackContext = TableCallbackContextType
  type TableFilter = TableFilterType
  type TableFilterContext = TableFilterContextType
  type TableModelValue = TableModelValueType
  type TablePageChangePayload = TablePageChangePayloadType
  type STablePageAttrs = STablePageAttrsType
  type TableSelectionType = TableSelectionTypeType
  type STableProps = STablePropsType
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $toast: typeof import('@sybz-components/utils').$toast
  }
  export interface GlobalComponents {
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/backtop/home.html | 查看文档}
     *
     * s-backtop 原生回到顶部组件，支持拖动位置、目标容器、显示阈值、滚动时长和 useStyleProps 样式简写。
     */
    SBacktop: (typeof import('./types/components/backtop'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/backtop/home.html | 查看文档}
     *
     * s-backtop 原生回到顶部组件，支持拖动位置、目标容器、显示阈值、滚动时长和 useStyleProps 样式简写。
     */
    's-backtop': (typeof import('./types/components/backtop'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/baseHeader/home.html | 查看文档}
     */
    SBaseHeader: (typeof import('./types/components/company/baseHeader'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/baseHeader/home.html | 查看文档}
     */
    's-base-header': (typeof import('./types/components/company/baseHeader'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/buildTime/home.html | 查看文档}
     */
    SBuildTime: (typeof import('./types/components/buildTime'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/buildTime/home.html | 查看文档}
     */
    's-build-time': (typeof import('./types/components/buildTime'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
     *
     * s-button 按钮组件，bg 控制 text 按钮是否常显背景；color 为自定义按钮色，自动计算交互色，支持 ghost、plain、text、link 和禁用态，文字色使用 c；plain、text、link 和自定义 color 优先于主题 variant；time 为首次立即触发的点击节流，loading=false 只隐藏节流 loading；copy 支持悬停复制，icon 支持组件、图标名和 HTTP 图片；常规按钮 mini / small / default / large 高度为 20 / 24 / 32 / 40px，默认 default。
     */
    SButton: (typeof import('./types/components/button'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/button/home.html | 查看文档}
     *
     * s-button 按钮组件，bg 控制 text 按钮是否常显背景；color 为自定义按钮色，自动计算交互色，支持 ghost、plain、text、link 和禁用态，文字色使用 c；plain、text、link 和自定义 color 优先于主题 variant；time 为首次立即触发的点击节流，loading=false 只隐藏节流 loading；copy 支持悬停复制，icon 支持组件、图标名和 HTTP 图片；常规按钮 mini / small / default / large 高度为 20 / 24 / 32 / 40px，默认 default。
     */
    's-button': (typeof import('./types/components/button'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/capacityProgress/home.html | 查看文档}
     */
    SCapacityProgress: (typeof import('./types/components/company/capacityProgress'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/capacityProgress/home.html | 查看文档}
     */
    's-capacity-progress': (typeof import('./types/components/company/capacityProgress'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/card/home.html | 查看文档}
     *
     * s-card 卡片组件，title、subTitle、append 和 extra 支持直接传入字符串；subTitle 经 s-title 的 SafeHtml 渲染并支持 sub-title 插槽；append 显示在主标题右侧，并支持区块合并、展开收起、阴影、透明背景和主题样式；移动端默认使用更紧凑的内边距。
     */
    SCard: (typeof import('./types/components/card'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/card/home.html | 查看文档}
     *
     * s-card 卡片组件，title、subTitle、append 和 extra 支持直接传入字符串；subTitle 经 s-title 的 SafeHtml 渲染并支持 sub-title 插槽；append 显示在主标题右侧，并支持区块合并、展开收起、阴影、透明背景和主题样式；移动端默认使用更紧凑的内边距。
     */
    's-card': (typeof import('./types/components/card'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
     *
     * s-checkbox 多选组件，统一使用全局合并配置；options 与默认插槽均支持全选和反选；每次有效变更只触发一次 update:modelValue 和 change（完整数组）；设置 min 或 max 时 showAll 默认 false（显式值优先），否则默认 true；min/max 由组件统一校验，约束鼠标、键盘、全选及反选操作，触及限制时默认提示最少选/最多选 x 个；左侧 title 复用 s-comp-title 的 label 样式，required 显示必填星号，title 右侧支持说明提示图标；全选和反选只操作可选项，批量选中、清空或反选保留禁用项原值；border 默认 false，普通选项、全选项和默认插槽中的选项支持边框，单项 border 优先，border=true 优先于 variant 并使用普通多选项；支持 gap 单值或 [水平, 垂直] 数组、size="mini|small|default|large" 和 variant="checkbox|button"；选项对象支持 label、value、disabled、slot、icon、iconAttrs。
     */
    SCheckbox: (typeof import('./types/components/checkbox'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/checkbox/home.html | 查看文档}
     *
     * s-checkbox 多选组件，统一使用全局合并配置；options 与默认插槽均支持全选和反选；每次有效变更只触发一次 update:modelValue 和 change（完整数组）；设置 min 或 max 时 showAll 默认 false（显式值优先），否则默认 true；min/max 由组件统一校验，约束鼠标、键盘、全选及反选操作，触及限制时默认提示最少选/最多选 x 个；左侧 title 复用 s-comp-title 的 label 样式，required 显示必填星号，title 右侧支持说明提示图标；全选和反选只操作可选项，批量选中、清空或反选保留禁用项原值；border 默认 false，普通选项、全选项和默认插槽中的选项支持边框，单项 border 优先，border=true 优先于 variant 并使用普通多选项；支持 gap 单值或 [水平, 垂直] 数组、size="mini|small|default|large" 和 variant="checkbox|button"；选项对象支持 label、value、disabled、slot、icon、iconAttrs。
     */
    's-checkbox': (typeof import('./types/components/checkbox'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/clickOutside/home.html | 查看文档}
     */
    SClickOutside: (typeof import('./types/components/clickOutside'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/clickOutside/home.html | 查看文档}
     */
    's-click-outside': (typeof import('./types/components/clickOutside'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/compTitle/home.html | 查看文档}
     *
     * s-comp-title 标题，type="input" 为输入框前缀，type="label" 为普通控件标签；required 在标题左侧显示必填星号；默认插槽优先于 title，可放入自定义标题内容。
     */
    SCompTitle: (typeof import('./types/components/compTitle'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/compTitle/home.html | 查看文档}
     *
     * s-comp-title 标题，type="input" 为输入框前缀，type="label" 为普通控件标签；required 在标题左侧显示必填星号；默认插槽优先于 title，可放入自定义标题内容。
     */
    's-comp-title': (typeof import('./types/components/compTitle'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/configProvider/home.html | 查看文档}
     *
     * s-config-provider 为子树提供 Element Plus 配置及 sybz 组件默认值，theme 支持 default / chenghua / shijingshan / sybz / gulou（鼓楼配色预设），支持通过 device 配置设备适配（pc 默认、mobile 强制移动端、auto 按 768px 视口自动判断），并支持在自身容器使用样式简写属性。
     */
    SConfigProvider: import('./types/components/configProvider').SConfigProviderComponent
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/configProvider/home.html | 查看文档}
     *
     * s-config-provider 为子树提供 Element Plus 配置及 sybz 组件默认值，theme 支持 default / chenghua / shijingshan / sybz / gulou（鼓楼配色预设），支持通过 device 配置设备适配（pc 默认、mobile 强制移动端、auto 按 768px 视口自动判断），并支持在自身容器使用样式简写属性。
     */
    's-config-provider': import('./types/components/configProvider').SConfigProviderComponent
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/datePicker/home.html | 查看文档}
     *
     * s-date-picker 日期选择组件，required 仅在左侧显示必填星号、不触发校验；支持标题、宽高、主题、内置快捷项、右侧说明提示图标，以及通过 futureOnly 限制只能选择当前日期或周期之后的值；移动端未指定宽度时默认 100%。
     */
    SDatePicker: (typeof import('./types/components/datePicker'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/datePicker/home.html | 查看文档}
     *
     * s-date-picker 日期选择组件，required 仅在左侧显示必填星号、不触发校验；支持标题、宽高、主题、内置快捷项、右侧说明提示图标，以及通过 futureOnly 限制只能选择当前日期或周期之后的值；移动端未指定宽度时默认 100%。
     */
    's-date-picker': (typeof import('./types/components/datePicker'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/descriptions/home.html | 查看文档}
     *
     * s-descriptions 描述列表，支持每项配置 column、showAll 和 tooltipAttrs，单项 showAll/tooltipAttrs 优先于组件级配置；移动端未指定 column 时默认单列。
     */
    SDescriptions: (typeof import('./types/components/descriptions'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/descriptions/home.html | 查看文档}
     *
     * s-descriptions 描述列表，支持每项配置 column、showAll 和 tooltipAttrs，单项 showAll/tooltipAttrs 优先于组件级配置；移动端未指定 column 时默认单列。
     */
    's-descriptions': (typeof import('./types/components/descriptions'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
     *
     * s-dialog 弹框组件，headerActions 默认 false，启用后在关闭按钮左侧平铺最小化和全屏按钮，可原位最小化（保留遮罩与正文状态）或切换全屏；支持 Element Plus Dialog/Drawer 属性；title、append、subTitle、extra、footerLeft 统一支持 HTML / 已注册组件标签，dangerouslyUseHTMLString 默认 true，设为 false 显示纯文本，append / sub-title / extra / footerLeft 插槽优先，header 可替换整个标题区；extra 位于标题栏右侧、关闭 / 窗口操作按钮左侧，footerLeft 位于底部左侧并保留默认取消 / 确认按钮；size 支持 mini / small / default / large，控制标题栏、正文和底部间距及按钮尺寸，mini 的底部按钮默认使用 small；关闭时默认销毁内容（destroyOnClose 默认 true）；并支持 append、height、bodyStyle、loading、maximizeHeight 和 headerGradient（主题色渐变标题栏）等扩展属性；移动端顶部间距收紧、面板接近全屏宽并禁用拖拽。
     */
    SDialog: (typeof import('./types/components/dialog'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/dialog/home.html | 查看文档}
     *
     * s-dialog 弹框组件，headerActions 默认 false，启用后在关闭按钮左侧平铺最小化和全屏按钮，可原位最小化（保留遮罩与正文状态）或切换全屏；支持 Element Plus Dialog/Drawer 属性；title、append、subTitle、extra、footerLeft 统一支持 HTML / 已注册组件标签，dangerouslyUseHTMLString 默认 true，设为 false 显示纯文本，append / sub-title / extra / footerLeft 插槽优先，header 可替换整个标题区；extra 位于标题栏右侧、关闭 / 窗口操作按钮左侧，footerLeft 位于底部左侧并保留默认取消 / 确认按钮；size 支持 mini / small / default / large，控制标题栏、正文和底部间距及按钮尺寸，mini 的底部按钮默认使用 small；关闭时默认销毁内容（destroyOnClose 默认 true）；并支持 append、height、bodyStyle、loading、maximizeHeight 和 headerGradient（主题色渐变标题栏）等扩展属性；移动端顶部间距收紧、面板接近全屏宽并禁用拖拽。
     */
    's-dialog': (typeof import('./types/components/dialog'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/documentPreview/home.html | 查看文档}
     *
     * 文档预览组件，支持 PDF 原生预览和浏览器端 Word 预览，并提供下载兜底。默认插件在首次渲染时加载此组件。
     */
    SDocumentPreview: (typeof import('./types/components/documentPreview'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/documentPreview/home.html | 查看文档}
     *
     * 文档预览组件，支持 PDF 原生预览和浏览器端 Word 预览，并提供下载兜底。默认插件在首次渲染时加载此组件。
     */
    's-document-preview': (typeof import('./types/components/documentPreview'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/drawer/home.html | 查看文档}
     *
     * s-drawer 抽屉组件，移动端未指定 size 时默认占满屏幕宽度。
     */
    SDrawer: (typeof import('./types/components/drawer'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/drawer/home.html | 查看文档}
     *
     * s-drawer 抽屉组件，移动端未指定 size 时默认占满屏幕宽度。
     */
    's-drawer': (typeof import('./types/components/drawer'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/empty/home.html | 查看文档}
     *
     * s-empty 空状态组件，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先。
     */
    SEmpty: (typeof import('./types/components/empty'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/empty/home.html | 查看文档}
     *
     * s-empty 空状态组件，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先。
     */
    's-empty': (typeof import('./types/components/empty'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/fieldGroup/home.html | 查看文档}
     *
     * s-field-group 字段分组组件，把独立使用的 s-input / s-select 等字段控件包在一起，用组件的 ref 一次校验、清除组内所有字段；字段注册到最近的 s-field-group，支持嵌套汇总。
     */
    SFieldGroup: import('./types/components/fieldGroup').SFieldGroupComponent
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/fieldGroup/home.html | 查看文档}
     *
     * s-field-group 字段分组组件，把独立使用的 s-input / s-select 等字段控件包在一起，用组件的 ref 一次校验、清除组内所有字段；字段注册到最近的 s-field-group，支持嵌套汇总。
     */
    's-field-group': import('./types/components/fieldGroup').SFieldGroupComponent
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/flex/home.html | 查看文档}
     *
     * 支持所有 align / justify / alignContent 取值的布尔简写（ac、jsb、acc 等），完整属性优先；s-flex 弹性布局组件，支持方向及 column 垂直排列简写、换行、多行对齐、gap 单值或 [水平, 垂直] 数组、inline-flex 及容器伸缩和尺寸。
     */
    SFlex: (typeof import('./types/components/flex'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/flex/home.html | 查看文档}
     *
     * 支持所有 align / justify / alignContent 取值的布尔简写（ac、jsb、acc 等），完整属性优先；s-flex 弹性布局组件，支持方向及 column 垂直排列简写、换行、多行对齐、gap 单值或 [水平, 垂直] 数组、inline-flex 及容器伸缩和尺寸。
     */
    's-flex': (typeof import('./types/components/flex'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/form/home.html | 查看文档}
     *
     * s-form 表单组件，支持 schema 字段编排、最后一个字段 grow 填充剩余高度、字段控件 slots 配置、动态配置、标签主副文本、字段标签 tooltip 提示（dangerouslyUseHTMLString 默认 true）、可选的 tooltip 文本复制（copy 默认 false），tooltip 可与 labelRender 或标签插槽同时使用；移动端强制单列并默认顶部标签。
     */
    SForm: (typeof import('./types/components/form'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/form/home.html | 查看文档}
     *
     * s-form 表单组件，支持 schema 字段编排、最后一个字段 grow 填充剩余高度、字段控件 slots 配置、动态配置、标签主副文本、字段标签 tooltip 提示（dangerouslyUseHTMLString 默认 true）、可选的 tooltip 文本复制（copy 默认 false），tooltip 可与 labelRender 或标签插槽同时使用；移动端强制单列并默认顶部标签。
     */
    's-form': (typeof import('./types/components/form'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/functionSourceCode/home.html | 查看文档}
     */
    SFunctionSourceCode: (typeof import('./types/components/functionSourceCode'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/functionSourceCode/home.html | 查看文档}
     */
    's-function-source-code': (typeof import('./types/components/functionSourceCode'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/icon/home.html | 查看文档}
     *
     * color 支持语义色与 CSS 颜色；spin 支持布尔值、每圈毫秒数或旋转配置对象；Iconify 图标查询：https://icon-sets.iconify.design/；s-icon 图标组件，支持 Element Plus、Iconify、CSS class、SVG、在线图片和 Vue 图标组件等图标来源；href 和 target 控制链接跳转，link 控制鼠标移入配色；attrs 透传给当前图标节点，tooltipAttrs 及普通未声明属性透传给 tooltip；width / height 控制容器宽高，仅设置一边时保持正方形；背景圆角使用通用 br 属性；preview 点击预览图片或 SVG 图标。
     */
    SIcon: (typeof import('./types/components/icon'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/icon/home.html | 查看文档}
     *
     * color 支持语义色与 CSS 颜色；spin 支持布尔值、每圈毫秒数或旋转配置对象；Iconify 图标查询：https://icon-sets.iconify.design/；s-icon 图标组件，支持 Element Plus、Iconify、CSS class、SVG、在线图片和 Vue 图标组件等图标来源；href 和 target 控制链接跳转，link 控制鼠标移入配色；attrs 透传给当前图标节点，tooltipAttrs 及普通未声明属性透传给 tooltip；width / height 控制容器宽高，仅设置一边时保持正方形；背景圆角使用通用 br 属性；preview 点击预览图片或 SVG 图标。
     */
    's-icon': (typeof import('./types/components/icon'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/image/home.html | 查看文档}
     *
     * s-image 图片组件，完整兼容 Element Plus Image，并支持宽高、公共基础路径、源码资源解析、预览下载和自定义下载文件名。
     */
    SImage: (typeof import('./types/components/image'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/image/home.html | 查看文档}
     *
     * s-image 图片组件，完整兼容 Element Plus Image，并支持宽高、公共基础路径、源码资源解析、预览下载和自定义下载文件名。
     */
    's-image': (typeof import('./types/components/image'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/input/home.html | 查看文档}
     *
     * s-input 输入框组件，移动端未指定宽度时默认 100%；设置 maxlength 后默认显示已输入字数 / 最大字数，showWordLimit 可显式关闭统计；prepend / prefix / suffix / append 支持字符串或数字属性简写及同名插槽，插槽优先，prepend 优先于 title；inputAttrs 可配置内部输入组件的属性、事件和样式，同名配置优先于外层；inputAttrs.width 仅控制中间输入区宽度，不包含 title、prepend 和 append；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；宽高由通用样式属性 width / w / height / h 控制；支持上边框嵌入标题、一键清空、溢出提示、自动补全、输入防抖事件、快捷搜索按钮、quickOptions 快速填充和右侧说明提示图标；v-model 始终立即更新，debounce 控制 debounced-input 事件的延迟，true 为 500ms，开启 search 后清空默认触发空值搜索，@clear 可覆盖；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    SInput: (typeof import('./types/components/input'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/input/home.html | 查看文档}
     *
     * s-input 输入框组件，移动端未指定宽度时默认 100%；设置 maxlength 后默认显示已输入字数 / 最大字数，showWordLimit 可显式关闭统计；prepend / prefix / suffix / append 支持字符串或数字属性简写及同名插槽，插槽优先，prepend 优先于 title；inputAttrs 可配置内部输入组件的属性、事件和样式，同名配置优先于外层；inputAttrs.width 仅控制中间输入区宽度，不包含 title、prepend 和 append；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；宽高由通用样式属性 width / w / height / h 控制；支持上边框嵌入标题、一键清空、溢出提示、自动补全、输入防抖事件、快捷搜索按钮、quickOptions 快速填充和右侧说明提示图标；v-model 始终立即更新，debounce 控制 debounced-input 事件的延迟，true 为 500ms，开启 search 后清空默认触发空值搜索，@clear 可覆盖；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    's-input': (typeof import('./types/components/input'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/inputNumber/home.html | 查看文档}
     *
     * s-input-number 数字输入框组件，移动端未指定宽度时默认 100%；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；支持上边框嵌入标题、右侧说明提示图标、quickOptions 快速填充值；同时设置 min 和 max 时默认启用 loop，显式传入 loop 优先；右侧增减按钮长按 300ms 后按 50ms 间隔连续步进；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    SInputNumber: (typeof import('./types/components/inputNumber'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/inputNumber/home.html | 查看文档}
     *
     * s-input-number 数字输入框组件，移动端未指定宽度时默认 100%；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；支持上边框嵌入标题、右侧说明提示图标、quickOptions 快速填充值；同时设置 min 和 max 时默认启用 loop，显式传入 loop 优先；右侧增减按钮长按 300ms 后按 50ms 间隔连续步进；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    's-input-number': (typeof import('./types/components/inputNumber'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/inputTags/home.html | 查看文档}
     *
     * s-input-tags 标签输入组件，按可配置的 splitRegExp 把输入或粘贴的文本（中英文逗号、顿号、分号、空白等）切分成多个标签，支持单个标签正则校验、去重、max/maxCount 数量限制、禁用、一键清空、tag 插槽，并可通过 tagAttrs 透传 s-tag 属性；singleLine 默认 true 时单行左右滚动，设为 false 时自动换行、高度随标签数量变化。
     */
    SInputTags: (typeof import('./types/components/inputTags'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/inputTags/home.html | 查看文档}
     *
     * s-input-tags 标签输入组件，按可配置的 splitRegExp 把输入或粘贴的文本（中英文逗号、顿号、分号、空白等）切分成多个标签，支持单个标签正则校验、去重、max/maxCount 数量限制、禁用、一键清空、tag 插槽，并可通过 tagAttrs 透传 s-tag 属性；singleLine 默认 true 时单行左右滚动，设为 false 时自动换行、高度随标签数量变化。
     */
    's-input-tags': (typeof import('./types/components/inputTags'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/item/home.html | 查看文档}
     *
     * 信息项，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先；标题与副标题默认显示 1 行，可通过 titleAttrs/subTitleAttrs 配置行数及 Tooltip 属性。
     */
    SItem: (typeof import('./types/components/item'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/item/home.html | 查看文档}
     *
     * 信息项，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先；标题与副标题默认显示 1 行，可通过 titleAttrs/subTitleAttrs 配置行数及 Tooltip 属性。
     */
    's-item': (typeof import('./types/components/item'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/json/home.html | 查看文档}
     *
     * s-json JSON 编辑组件，默认 v-model 与 v-model:data 均使用 JsonData，支持 processWidth 宽高、disabled 禁用、键名和值编辑、语法高亮、中文校验提示、格式化、压缩和复制。默认插件在首次渲染时加载此组件。
     */
    SJson: (typeof import('./types/components/json'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/json/home.html | 查看文档}
     *
     * s-json JSON 编辑组件，默认 v-model 与 v-model:data 均使用 JsonData，支持 processWidth 宽高、disabled 禁用、键名和值编辑、语法高亮、中文校验提示、格式化、压缩和复制。默认插件在首次渲染时加载此组件。
     */
    's-json': (typeof import('./types/components/json'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/markdown/home.html | 查看文档}
     *
     * s-markdown Markdown 与纯 HTML 编辑、实时预览组件，支持 v-model、宽高设置、安全过滤、图片全屏预览、缩放、旋转、多图切换和下载。默认插件在首次渲染时加载此组件。
     */
    SMarkdown: (typeof import('./types/components/markdown'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/markdown/home.html | 查看文档}
     *
     * s-markdown Markdown 与纯 HTML 编辑、实时预览组件，支持 v-model、宽高设置、安全过滤、图片全屏预览、缩放、旋转、多图切换和下载。默认插件在首次渲染时加载此组件。
     */
    's-markdown': (typeof import('./types/components/markdown'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/menu/home.html | 查看文档}
     *
     * s-menu 递归菜单组件，移动端未指定宽度时默认 100%，且不使用悬停展开；支持路由、图标、分组、默认展开、collapsible 控制是否允许收起、expandOnHover 控制收起后鼠标移入是否临时悬浮展开（展开宽度不挤占布局），header/footer 头尾配置及 header 内的 append 插槽（支持响应式对象、handler 点击回调、class/style 和折叠悬浮文案），默认插槽可在菜单列表下方放项目、最近记录等自定义内容，以及由 variant 控制的明暗外观和由 theme 控制的强调色（light 始终为白色背景）。size 支持 small / default / large 预设或配置对象，可统一设置字号、宽高、行高、内边距、图标和列表内边距；autoHeight 从顶部排列菜单，仅空间不足时压缩菜单项尺寸。
     */
    SMenu: (typeof import('./types/components/menu'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/menu/home.html | 查看文档}
     *
     * s-menu 递归菜单组件，移动端未指定宽度时默认 100%，且不使用悬停展开；支持路由、图标、分组、默认展开、collapsible 控制是否允许收起、expandOnHover 控制收起后鼠标移入是否临时悬浮展开（展开宽度不挤占布局），header/footer 头尾配置及 header 内的 append 插槽（支持响应式对象、handler 点击回调、class/style 和折叠悬浮文案），默认插槽可在菜单列表下方放项目、最近记录等自定义内容，以及由 variant 控制的明暗外观和由 theme 控制的强调色（light 始终为白色背景）。size 支持 small / default / large 预设或配置对象，可统一设置字号、宽高、行高、内边距、图标和列表内边距；autoHeight 从顶部排列菜单，仅空间不足时压缩菜单项尺寸。
     */
    's-menu': (typeof import('./types/components/menu'))['default']
    /**
     * s-onlyoffice 基于本地 OnlyOffice Document Server 的 Office 编辑组件，默认隐藏插件与 AI 工具，可通过 plugins / ai 属性开启；可通过实例方法下载、生成 Blob、读取文本。
     */
    SOnlyoffice: (typeof import('./types/components/onlyoffice'))['default']
    /**
     * s-onlyoffice 基于本地 OnlyOffice Document Server 的 Office 编辑组件，默认隐藏插件与 AI 工具，可通过 plugins / ai 属性开启；可通过实例方法下载、生成 Blob、读取文本。
     */
    's-onlyoffice': (typeof import('./types/components/onlyoffice'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/pagination/home.html | 查看文档}
     *
     * s-pagination 分页组件，支持主题、页码切换、每页条数选择、单页隐藏、回车跳页、总数展示以及内容超宽时横向滚动；移动端默认隐藏跳页和每页条数选择器，页码按钮数量默认为 5。
     */
    SPagination: (typeof import('./types/components/pagination'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/pagination/home.html | 查看文档}
     *
     * s-pagination 分页组件，支持主题、页码切换、每页条数选择、单页隐藏、回车跳页、总数展示以及内容超宽时横向滚动；移动端默认隐藏跳页和每页条数选择器，页码按钮数量默认为 5。
     */
    's-pagination': (typeof import('./types/components/pagination'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/popconfirm/home.html | 查看文档}
     *
     * s-popconfirm 确认弹层，minw 设置弹层最小宽度；固定高度或内容过长时正文滚动，footer 固定在弹层底部；title 和 content 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true）；设为 false 时按纯文本渲染。
     */
    SPopconfirm: (typeof import('./types/components/popconfirm'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/popconfirm/home.html | 查看文档}
     *
     * s-popconfirm 确认弹层，minw 设置弹层最小宽度；固定高度或内容过长时正文滚动，footer 固定在弹层底部；title 和 content 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true）；设为 false 时按纯文本渲染。
     */
    's-popconfirm': (typeof import('./types/components/popconfirm'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/preview/home.html | 查看文档}
     *
     * s-preview 文件预览组件，支持 TXT、CSV、TSV、PDF、Word、Excel、PPT，以及基于 s-markdown 的 Markdown 预览；容器内及弹窗中的 Word、Excel、PPT 预览优先尝试只读 OnlyOffice，不可用时自动回退浏览器端预览（PPT 无法在浏览器端预览时显示无法预览提示）；OnlyOffice 插件与 AI 工具默认关闭，可通过 onlyoffice.plugins / onlyoffice.ai 开启；新标签页中的 Word / Excel 使用浏览器端预览，PPT 使用下载兜底；Markdown 弹窗和新标签页默认启用编辑器的仅预览视图，工具栏仍可切换原始代码；弹窗标题栏使用统一图标操作并提供悬停提示；打开新标签页时立即关闭原弹窗，并转发额外属性给 s-dialog。默认插件在首次渲染时加载此组件。
     */
    SPreview: (typeof import('./types/components/preview'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/preview/home.html | 查看文档}
     *
     * s-preview 文件预览组件，支持 TXT、CSV、TSV、PDF、Word、Excel、PPT，以及基于 s-markdown 的 Markdown 预览；容器内及弹窗中的 Word、Excel、PPT 预览优先尝试只读 OnlyOffice，不可用时自动回退浏览器端预览（PPT 无法在浏览器端预览时显示无法预览提示）；OnlyOffice 插件与 AI 工具默认关闭，可通过 onlyoffice.plugins / onlyoffice.ai 开启；新标签页中的 Word / Excel 使用浏览器端预览，PPT 使用下载兜底；Markdown 弹窗和新标签页默认启用编辑器的仅预览视图，工具栏仍可切换原始代码；弹窗标题栏使用统一图标操作并提供悬停提示；打开新标签页时立即关闭原弹窗，并转发额外属性给 s-dialog。默认插件在首次渲染时加载此组件。
     */
    's-preview': (typeof import('./types/components/preview'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/progress/home.html | 查看文档}
     */
    SProgress: (typeof import('./types/components/progress'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/progress/home.html | 查看文档}
     */
    's-progress': (typeof import('./types/components/progress'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/radio/home.html | 查看文档}
     *
     * clearable 开启后再次点击已选项按 valueOnClear 清空，支持值或函数，默认 undefined；s-radio 单选组件，itemAttrs 统一设置每项属性、class 和 style，支持全局 radio.itemAttrs，单项配置优先；左侧 title 复用 s-comp-title 的 label 样式，默认解析白名单 HTML 和组件标签，dangerouslyUseHTMLString=false 时显示纯文本；required 显示必填星号，title 右侧支持说明提示图标；border=true 优先于 variant 并使用普通带边框单选项；普通 radio 的 gap 默认 16px，支持单值或 [水平, 垂直] 数组；button 忽略 gap、保持连续单行，超出时横向滚动；size 支持 mini 紧凑尺寸；选项对象支持 icon、iconAttrs。
     */
    SRadio: (typeof import('./types/components/radio'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/radio/home.html | 查看文档}
     *
     * clearable 开启后再次点击已选项按 valueOnClear 清空，支持值或函数，默认 undefined；s-radio 单选组件，itemAttrs 统一设置每项属性、class 和 style，支持全局 radio.itemAttrs，单项配置优先；左侧 title 复用 s-comp-title 的 label 样式，默认解析白名单 HTML 和组件标签，dangerouslyUseHTMLString=false 时显示纯文本；required 显示必填星号，title 右侧支持说明提示图标；border=true 优先于 variant 并使用普通带边框单选项；普通 radio 的 gap 默认 16px，支持单值或 [水平, 垂直] 数组；button 忽略 gap、保持连续单行，超出时横向滚动；size 支持 mini 紧凑尺寸；选项对象支持 icon、iconAttrs。
     */
    's-radio': (typeof import('./types/components/radio'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/row/home.html | 查看文档}
     */
    SRow: (typeof import('./types/components/row'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/row/home.html | 查看文档}
     */
    's-row': (typeof import('./types/components/row'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/scheduleCalendar/home.html | 查看文档}
     */
    SScheduleCalendar: (typeof import('./types/components/company/scheduleCalendar'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/company/scheduleCalendar/home.html | 查看文档}
     */
    's-schedule-calendar': (typeof import('./types/components/company/scheduleCalendar'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/scroll/home.html | 查看文档}
     *
     * s-scroll 自定义滚动区域，支持滚动条策略、方向、位置、初始坐标、边界事件及自动高度；scrollbarSize 为 0 时隐藏滚动条。
     */
    SScroll: (typeof import('./types/components/scroll'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/scroll/home.html | 查看文档}
     *
     * s-scroll 自定义滚动区域，支持滚动条策略、方向、位置、初始坐标、边界事件及自动高度；scrollbarSize 为 0 时隐藏滚动条。
     */
    's-scroll': (typeof import('./types/components/scroll'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/select/home.html | 查看文档}
     *
     * s-select 下拉选择组件，移动端未指定宽度时默认 100%，上下快速切换按钮 showQuick 默认关闭；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；loading 仅接受 boolean，显示选择框旋转图标和下拉层加载提示，并禁用右侧快速选择按钮，默认 false；trigger 支持 click / hover / focus，hover 时鼠标移入展开、移出收起，focus 时聚焦展开；支持上边框嵌入标题；全局 select 配置中的 Element Plus 属性自动透传给内部选择器，局部属性优先；空选项时占位文案默认为“暂无数据”，支持 emptyPlaceholder 自定义；height 支持数字、px 和百分比，百分比需要父容器具有可计算的高度；支持 options 配置和默认插槽直接传入 el-option，两种模式均支持快速切换，按钮仅由 showQuick 控制，空选项时仍显示；options 模式额外支持全选、反选和完整选项上下文，点击全选栏中除反选按钮外的任意位置可切换全选状态；支持 quickOptions 快速填充（多选时暂不显示）和右侧说明提示图标；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    SSelect: (typeof import('./types/components/select'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/select/home.html | 查看文档}
     *
     * s-select 下拉选择组件，移动端未指定宽度时默认 100%，上下快速切换按钮 showQuick 默认关闭；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；loading 仅接受 boolean，显示选择框旋转图标和下拉层加载提示，并禁用右侧快速选择按钮，默认 false；trigger 支持 click / hover / focus，hover 时鼠标移入展开、移出收起，focus 时聚焦展开；支持上边框嵌入标题；全局 select 配置中的 Element Plus 属性自动透传给内部选择器，局部属性优先；空选项时占位文案默认为“暂无数据”，支持 emptyPlaceholder 自定义；height 支持数字、px 和百分比，百分比需要父容器具有可计算的高度；支持 options 配置和默认插槽直接传入 el-option，两种模式均支持快速切换，按钮仅由 showQuick 控制，空选项时仍显示；options 模式额外支持全选、反选和完整选项上下文，点击全选栏中除反选按钮外的任意位置可切换全选状态；支持 quickOptions 快速填充（多选时暂不显示）和右侧说明提示图标；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。
     */
    's-select': (typeof import('./types/components/select'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/splitPane/home.html | 查看文档}
     */
    SSplitPane: (typeof import('./types/components/splitPane'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/splitPane/home.html | 查看文档}
     */
    's-split-pane': (typeof import('./types/components/splitPane'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/svg/home.html | 查看文档}
     */
    SSvg: (typeof import('./types/components/svg'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/svg/home.html | 查看文档}
     */
    's-svg': (typeof import('./types/components/svg'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/switch/home.html | 查看文档}
     *
     * s-switch 开关组件，title 使用 s-comp-title 的 label 样式显示左侧标题，required 显示必填星号。
     */
    SSwitch: (typeof import('./types/components/switch'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/switch/home.html | 查看文档}
     *
     * s-switch 开关组件，title 使用 s-comp-title 的 label 样式显示左侧标题，required 显示必填星号。
     */
    's-switch': (typeof import('./types/components/switch'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/table/home.html | 查看文档}
     *
     * s-table 表格组件，移动端默认使用更紧凑的分页；size 支持 mini、small、default、large，默认 default；sortable 可为有 prop 的数据列默认开启排序，columns 中单列 sortable（包括 false 和 custom）优先；列配置支持用 w 简写 width，同时设置时 w 优先；分页每页条数支持下拉及上下按钮快速切换，沿用 pageSizes 候选值和 page-change 事件；selectionType="multiple" 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable。
     */
    STable: (typeof import('./types/components/table'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/table/home.html | 查看文档}
     *
     * s-table 表格组件，移动端默认使用更紧凑的分页；size 支持 mini、small、default、large，默认 default；sortable 可为有 prop 的数据列默认开启排序，columns 中单列 sortable（包括 false 和 custom）优先；列配置支持用 w 简写 width，同时设置时 w 优先；分页每页条数支持下拉及上下按钮快速切换，沿用 pageSizes 候选值和 page-change 事件；selectionType="multiple" 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable。
     */
    's-table': (typeof import('./types/components/table'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tableSearch/home.html | 查看文档}
     */
    STableSearch: (typeof import('./types/components/tableSearch'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tableSearch/home.html | 查看文档}
     */
    's-table-search': (typeof import('./types/components/tableSearch'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tabs/home.html | 查看文档}
     *
     * s-tabs 标签页组件，移动端默认尺寸更紧凑；modelValue 支持 string / number / boolean / null / undefined，并支持 capsule、capsule-theme 类型、主题、mini/small/default/large 尺寸、width/height 及其 w/h 缩写、headerMargin，以及头部右侧的 extra 属性和插槽。
     */
    STabs: (typeof import('./types/components/tabs'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tabs/home.html | 查看文档}
     *
     * s-tabs 标签页组件，移动端默认尺寸更紧凑；modelValue 支持 string / number / boolean / null / undefined，并支持 capsule、capsule-theme 类型、主题、mini/small/default/large 尺寸、width/height 及其 w/h 缩写、headerMargin，以及头部右侧的 extra 属性和插槽。
     */
    's-tabs': (typeof import('./types/components/tabs'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tag/home.html | 查看文档}
     *
     * s-tag 标签组件，支持状态映射、主题和 mini / small / default / large 尺寸，mini 高度为 16px；文本溢出时自动省略并显示完整提示；tooltipAttrs 可透传并覆盖内部 s-tooltip 属性。
     */
    STag: (typeof import('./types/components/tag'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tag/home.html | 查看文档}
     *
     * s-tag 标签组件，支持状态映射、主题和 mini / small / default / large 尺寸，mini 高度为 16px；文本溢出时自动省略并显示完整提示；tooltipAttrs 可透传并覆盖内部 s-tooltip 属性。
     */
    's-tag': (typeof import('./types/components/tag'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/test/home.html | 查看文档}
     */
    STest: (typeof import('./types/components/test'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/test/home.html | 查看文档}
     */
    's-test': (typeof import('./types/components/test'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/text/home.html | 查看文档}
     *
     * s-text 文字组件，copy 支持悬停复制，支持语义色、常用颜色、文字渐变、行数省略、根元素，以及 mark 高亮（主题浅主色底、默认继承文字色，bg 可覆盖背景）、loading 等待流光和 code 代码片段；disabled 禁止点击，loading 高光从左到右斜向扫过，link 使用链接文字样式，默认均为 false。dangerouslyUseHTMLString 默认 true，可解析插槽字符串中的白名单 HTML 和已全局注册的组件标签。可通过 fs/fw/td 等样式简写设置排版；span 等行内标签在使用纵向间距或宽高简写时会自动切换为 inline-block 显示。
     */
    SText: (typeof import('./types/components/text'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/text/home.html | 查看文档}
     *
     * s-text 文字组件，copy 支持悬停复制，支持语义色、常用颜色、文字渐变、行数省略、根元素，以及 mark 高亮（主题浅主色底、默认继承文字色，bg 可覆盖背景）、loading 等待流光和 code 代码片段；disabled 禁止点击，loading 高光从左到右斜向扫过，link 使用链接文字样式，默认均为 false。dangerouslyUseHTMLString 默认 true，可解析插槽字符串中的白名单 HTML 和已全局注册的组件标签。可通过 fs/fw/td 等样式简写设置排版；span 等行内标签在使用纵向间距或宽高简写时会自动切换为 inline-block 显示。
     */
    's-text': (typeof import('./types/components/text'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/title/home.html | 查看文档}
     *
     * s-title 标题组件，title、append 和 subTitle 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true），支持任意已全局注册的组件标签（如 s-text、s-tag、s-button、el-button）和白名单 HTML（如 code、mark）；设为 false 时按纯文本渲染。支持通过 fs 设置标题字号和左侧竖线高度，icon 属性或插槽设置图标；标题可显示纯文本 tooltip，右侧支持说明提示图标。
     */
    STitle: (typeof import('./types/components/title'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/title/home.html | 查看文档}
     *
     * s-title 标题组件，title、append 和 subTitle 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true），支持任意已全局注册的组件标签（如 s-text、s-tag、s-button、el-button）和白名单 HTML（如 code、mark）；设为 false 时按纯文本渲染。支持通过 fs 设置标题字号和左侧竖线高度，icon 属性或插槽设置图标；标题可显示纯文本 tooltip，右侧支持说明提示图标。
     */
    's-title': (typeof import('./types/components/title'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tooltip/home.html | 查看文档}
     *
     * s-tooltip 文字提示组件，移动端未显式指定 trigger 时默认点击触发；支持文本溢出提示与多行省略；class/style 应用在外层，设置外层样式时按内部内容的可见范围定位，排除外层 margin/padding。
     */
    STooltip: (typeof import('./types/components/tooltip'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/tooltip/home.html | 查看文档}
     *
     * s-tooltip 文字提示组件，移动端未显式指定 trigger 时默认点击触发；支持文本溢出提示与多行省略；class/style 应用在外层，设置外层样式时按内部内容的可见范围定位，排除外层 margin/padding。
     */
    's-tooltip': (typeof import('./types/components/tooltip'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/upload/home.html | 查看文档}
     *
     * s-upload 上传组件；选中文件后立即拦截空文件、读取失败和常见图片解码失败（手动上传同样生效），请求前等待校验完成，通过 validation-error 返回 integrity 原因；普通文档不保证内容完整性。
     */
    SUpload: (typeof import('./types/components/upload'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/upload/home.html | 查看文档}
     *
     * s-upload 上传组件；选中文件后立即拦截空文件、读取失败和常见图片解码失败（手动上传同样生效），请求前等待校验完成，通过 validation-error 返回 integrity 原因；普通文档不保证内容完整性。
     */
    's-upload': (typeof import('./types/components/upload'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/warning/home.html | 查看文档}
     *
     * s-warning 提示组件，间距使用通用 ml 等样式属性；type 支持 primary、success、info、simple、warning、danger，默认和未知值回退 primary（不支持 error），icon 可直接指定图标；iconAttrs.color 优先于 type；size 支持 mini、small、default、large；title、extra、content 默认解析白名单 HTML 和已注册组件标签，dangerouslyUseHTMLString 设为 false 时显示纯文本；extra 在标题右侧显示，也可使用 extra 插槽；正文优先使用 content 插槽，其次默认插槽，最后 content 属性（默认空字符串）；尺寸统一使用 useStyleProps 的 w/width、h/height，指定高度后内容垂直居中。
     */
    SWarning: (typeof import('./types/components/warning'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/warning/home.html | 查看文档}
     *
     * s-warning 提示组件，间距使用通用 ml 等样式属性；type 支持 primary、success、info、simple、warning、danger，默认和未知值回退 primary（不支持 error），icon 可直接指定图标；iconAttrs.color 优先于 type；size 支持 mini、small、default、large；title、extra、content 默认解析白名单 HTML 和已注册组件标签，dangerouslyUseHTMLString 设为 false 时显示纯文本；extra 在标题右侧显示，也可使用 extra 插槽；正文优先使用 content 插槽，其次默认插槽，最后 content 属性（默认空字符串）；尺寸统一使用 useStyleProps 的 w/width、h/height，指定高度后内容垂直居中。
     */
    's-warning': (typeof import('./types/components/warning'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/wrapper/home.html | 查看文档}
     *
     * s-wrapper 布局容器，column 设置每行列数；width 和 height 支持数字、px、百分比等，默认不设置宽高；百分比高度需要父容器具有明确高度。
     */
    SWrapper: (typeof import('./types/components/wrapper'))['default']
    /**
     * {@link https://liulihao88.github.io/sybz-components/components/wrapper/home.html | 查看文档}
     *
     * s-wrapper 布局容器，column 设置每行列数；width 和 height 支持数字、px、百分比等，默认不设置宽高；百分比高度需要父容器具有明确高度。
     */
    's-wrapper': (typeof import('./types/components/wrapper'))['default']
  }
}

export type SBacktopComponent = (typeof import('./types/components/backtop'))['default']
export type SBacktopInstance = ComponentInstance<SBacktopComponent>
export type SBacktopPublicProps = SBacktopInstance['$props']

export type SBaseHeaderComponent = (typeof import('./types/components/company/baseHeader'))['default']
export type SBaseHeaderInstance = ComponentInstance<SBaseHeaderComponent>
export type SBaseHeaderPublicProps = SBaseHeaderInstance['$props']

export type SBuildTimeComponent = (typeof import('./types/components/buildTime'))['default']
export type SBuildTimeInstance = ComponentInstance<SBuildTimeComponent>
export type SBuildTimePublicProps = SBuildTimeInstance['$props']

export type SButtonComponent = import('./types/components/button').SButtonComponent
export type SButtonInstance = ComponentInstance<SButtonComponent>
export type SButtonPublicProps = import('./types/components/button').SButtonPublicProps

export type SCapacityProgressComponent = (typeof import('./types/components/company/capacityProgress'))['default']
export type SCapacityProgressInstance = ComponentInstance<SCapacityProgressComponent>
export type SCapacityProgressPublicProps = SCapacityProgressInstance['$props']

export type SCardComponent = (typeof import('./types/components/card'))['default']
export type SCardInstance = ComponentInstance<SCardComponent>
export type SCardPublicProps = SCardInstance['$props']

export type SCheckboxComponent = import('./types/components/checkbox').SCheckboxComponent
export type SCheckboxInstance = ComponentInstance<SCheckboxComponent>
export type SCheckboxPublicProps = import('./types/components/checkbox').SCheckboxPublicProps

export type SClickOutsideComponent = (typeof import('./types/components/clickOutside'))['default']
export type SClickOutsideInstance = ComponentInstance<SClickOutsideComponent>
export type SClickOutsidePublicProps = SClickOutsideInstance['$props']

export type SCompTitleComponent = (typeof import('./types/components/compTitle'))['default']
export type SCompTitleInstance = ComponentInstance<SCompTitleComponent>
export type SCompTitlePublicProps = SCompTitleInstance['$props']

export type SConfigProviderComponent = import('./types/components/configProvider').SConfigProviderComponent
export type SConfigProviderInstance = ComponentInstance<SConfigProviderComponent>
export type SConfigProviderPublicProps = import('./types/components/configProvider').SConfigProviderPublicProps

export type SDatePickerComponent = import('./types/components/datePicker').SDatePickerComponent
export type SDatePickerInstance = ComponentInstance<SDatePickerComponent>
export type SDatePickerPublicProps = import('./types/components/datePicker').SDatePickerPublicProps

export type SDescriptionsComponent = import('./types/components/descriptions').SDescriptionsComponent
export type SDescriptionsInstance = ComponentInstance<SDescriptionsComponent>
export type SDescriptionsPublicProps = import('./types/components/descriptions').SDescriptionsPublicProps

export type SDialogComponent = import('./types/components/dialog').SDialogComponent
export type SDialogInstance = ComponentInstance<SDialogComponent>
export type SDialogPublicProps = import('./types/components/dialog').SDialogPublicProps

export type SDocumentPreviewComponent = import('./types/components/documentPreview').SDocumentPreviewComponent
export type SDocumentPreviewInstance = ComponentInstance<SDocumentPreviewComponent>
export type SDocumentPreviewPublicProps = import('./types/components/documentPreview').SDocumentPreviewPublicProps

export type SDrawerComponent = import('./types/components/drawer').SDrawerComponent
export type SDrawerInstance = ComponentInstance<SDrawerComponent>
export type SDrawerPublicProps = import('./types/components/drawer').SDrawerPublicProps

export type SEmptyComponent = import('./types/components/empty').SEmptyComponent
export type SEmptyInstance = ComponentInstance<SEmptyComponent>
export type SEmptyPublicProps = import('./types/components/empty').SEmptyPublicProps

export type SFieldGroupComponent = import('./types/components/fieldGroup').SFieldGroupComponent
export type SFieldGroupInstance = ComponentInstance<SFieldGroupComponent>
export type SFieldGroupPublicProps = SFieldGroupInstance['$props']

export type SFlexComponent = (typeof import('./types/components/flex'))['default']
export type SFlexInstance = ComponentInstance<SFlexComponent>
export type SFlexPublicProps = SFlexInstance['$props']

export type SFormComponent = import('./types/components/form').SFormComponent
export type SFormInstance = ComponentInstance<SFormComponent>
export type SFormPublicProps = import('./types/components/form').SFormPublicProps

export type SFunctionSourceCodeComponent = (typeof import('./types/components/functionSourceCode'))['default']
export type SFunctionSourceCodeInstance = ComponentInstance<SFunctionSourceCodeComponent>
export type SFunctionSourceCodePublicProps = SFunctionSourceCodeInstance['$props']

export type SIconComponent = (typeof import('./types/components/icon'))['default']
export type SIconInstance = ComponentInstance<SIconComponent>
export type SIconPublicProps = SIconInstance['$props']

export type SImageComponent = import('./types/components/image').SImageComponent
export type SImageInstance = ComponentInstance<SImageComponent>
export type SImagePublicProps = import('./types/components/image').SImagePublicProps

export type SInputComponent = import('./types/components/input').SInputComponent
export type SInputInstance = ComponentInstance<SInputComponent>
export type SInputPublicProps = import('./types/components/input').SInputPublicProps

export type SInputNumberComponent = import('./types/components/inputNumber').SInputNumberComponent
export type SInputNumberInstance = ComponentInstance<SInputNumberComponent>
export type SInputNumberPublicProps = import('./types/components/inputNumber').SInputNumberPublicProps

export type SInputTagsComponent = (typeof import('./types/components/inputTags'))['default']
export type SInputTagsInstance = ComponentInstance<SInputTagsComponent>
export type SInputTagsPublicProps = SInputTagsInstance['$props']

export type SItemComponent = (typeof import('./types/components/item'))['default']
export type SItemInstance = ComponentInstance<SItemComponent>
export type SItemPublicProps = SItemInstance['$props']

export type SJsonComponent = import('./types/components/json').SJsonComponent
export type SJsonInstance = ComponentInstance<SJsonComponent>
export type SJsonPublicProps = import('./types/components/json').SJsonPublicProps

export type SMarkdownComponent = import('./types/components/markdown').SMarkdownComponent
export type SMarkdownInstance = ComponentInstance<SMarkdownComponent>
export type SMarkdownPublicProps = import('./types/components/markdown').SMarkdownPublicProps

export type SMenuComponent = (typeof import('./types/components/menu'))['default']
export type SMenuInstance = ComponentInstance<SMenuComponent>
export type SMenuPublicProps = SMenuInstance['$props']

export type SOnlyofficeComponent = (typeof import('./types/components/onlyoffice'))['default']
export type SOnlyofficeInstance = ComponentInstance<SOnlyofficeComponent>
export type SOnlyofficePublicProps = SOnlyofficeInstance['$props']

export type SPaginationComponent = import('./types/components/pagination').SPaginationComponent
export type SPaginationInstance = ComponentInstance<SPaginationComponent>
export type SPaginationPublicProps = import('./types/components/pagination').SPaginationPublicProps

export type SPopconfirmComponent = import('./types/components/popconfirm').SPopconfirmComponent
export type SPopconfirmInstance = ComponentInstance<SPopconfirmComponent>
export type SPopconfirmPublicProps = import('./types/components/popconfirm').SPopconfirmPublicProps

export type SPreviewComponent = (typeof import('./types/components/preview'))['default']
export type SPreviewInstance = ComponentInstance<SPreviewComponent>
export type SPreviewPublicProps = SPreviewInstance['$props']

export type SProgressComponent = import('./types/components/progress').SProgressComponent
export type SProgressInstance = ComponentInstance<SProgressComponent>
export type SProgressPublicProps = import('./types/components/progress').SProgressPublicProps

export type SRadioComponent = import('./types/components/radio').SRadioComponent
export type SRadioInstance = ComponentInstance<SRadioComponent>
export type SRadioPublicProps = import('./types/components/radio').SRadioPublicProps

export type SRowComponent = import('./types/components/row').SRowComponent
export type SRowInstance = ComponentInstance<SRowComponent>
export type SRowPublicProps = import('./types/components/row').SRowPublicProps

export type SScheduleCalendarComponent = (typeof import('./types/components/company/scheduleCalendar'))['default']
export type SScheduleCalendarInstance = ComponentInstance<SScheduleCalendarComponent>
export type SScheduleCalendarPublicProps = SScheduleCalendarInstance['$props']

export type SScrollComponent = (typeof import('./types/components/scroll'))['default']
export type SScrollInstance = ComponentInstance<SScrollComponent>
export type SScrollPublicProps = SScrollInstance['$props']

export type SSelectComponent = import('./types/components/select').SSelectComponent
export type SSelectInstance = ComponentInstance<SSelectComponent>
export type SSelectPublicProps = import('./types/components/select').SSelectPublicProps

export type SSplitPaneComponent = (typeof import('./types/components/splitPane'))['default']
export type SSplitPaneInstance = ComponentInstance<SSplitPaneComponent>
export type SSplitPanePublicProps = SSplitPaneInstance['$props']

export type SSvgComponent = (typeof import('./types/components/svg'))['default']
export type SSvgInstance = ComponentInstance<SSvgComponent>
export type SSvgPublicProps = SSvgInstance['$props']

export type SSwitchComponent = import('./types/components/switch').SSwitchComponent
export type SSwitchInstance = ComponentInstance<SSwitchComponent>
export type SSwitchPublicProps = import('./types/components/switch').SSwitchPublicProps

export type STableComponent = import('./types/components/table').STableComponent
export type STableInstance = ComponentInstance<STableComponent>
export type STablePublicProps = import('./types/components/table').STablePublicProps

export type STableSearchComponent = (typeof import('./types/components/tableSearch'))['default']
export type STableSearchInstance = ComponentInstance<STableSearchComponent>
export type STableSearchPublicProps = STableSearchInstance['$props']

export type STabsComponent = import('./types/components/tabs').STabsComponent
export type STabsInstance = ComponentInstance<STabsComponent>
export type STabsPublicProps = import('./types/components/tabs').STabsPublicProps

export type STagComponent = import('./types/components/tag').STagComponent
export type STagInstance = ComponentInstance<STagComponent>
export type STagPublicProps = import('./types/components/tag').STagPublicProps

export type STestComponent = (typeof import('./types/components/test'))['default']
export type STestInstance = ComponentInstance<STestComponent>
export type STestPublicProps = STestInstance['$props']

export type STextComponent = (typeof import('./types/components/text'))['default']
export type STextInstance = ComponentInstance<STextComponent>
export type STextPublicProps = STextInstance['$props']

export type STitleComponent = (typeof import('./types/components/title'))['default']
export type STitleInstance = ComponentInstance<STitleComponent>
export type STitlePublicProps = STitleInstance['$props']

export type STooltipComponent = import('./types/components/tooltip').STooltipComponent
export type STooltipInstance = ComponentInstance<STooltipComponent>
export type STooltipPublicProps = import('./types/components/tooltip').STooltipPublicProps

export type SUploadComponent = import('./types/components/upload').SUploadComponent
export type SUploadInstance = ComponentInstance<SUploadComponent>
export type SUploadPublicProps = import('./types/components/upload').SUploadPublicProps

export type SWarningComponent = (typeof import('./types/components/warning'))['default']
export type SWarningInstance = ComponentInstance<SWarningComponent>
export type SWarningPublicProps = SWarningInstance['$props']

export type SWrapperComponent = (typeof import('./types/components/wrapper'))['default']
export type SWrapperInstance = ComponentInstance<SWrapperComponent>
export type SWrapperPublicProps = SWrapperInstance['$props']

declare global {
  namespace JSX {
    export interface IntrinsicElements {
      's-backtop': JSXComponentProps<SBacktopPublicProps>
      's-base-header': JSXComponentProps<SBaseHeaderPublicProps>
      's-build-time': JSXComponentProps<SBuildTimePublicProps>
      's-button': JSXComponentProps<SButtonPublicProps>
      's-capacity-progress': JSXComponentProps<SCapacityProgressPublicProps>
      's-card': JSXComponentProps<SCardPublicProps>
      's-checkbox': JSXComponentProps<SCheckboxPublicProps>
      's-click-outside': JSXComponentProps<SClickOutsidePublicProps>
      's-comp-title': JSXComponentProps<SCompTitlePublicProps>
      's-config-provider': JSXComponentProps<SConfigProviderPublicProps>
      's-date-picker': JSXComponentProps<SDatePickerPublicProps>
      's-descriptions': JSXComponentProps<SDescriptionsPublicProps>
      's-dialog': JSXComponentProps<SDialogPublicProps>
      's-document-preview': JSXComponentProps<SDocumentPreviewPublicProps>
      's-drawer': JSXComponentProps<SDrawerPublicProps>
      's-empty': JSXComponentProps<SEmptyPublicProps>
      's-field-group': JSXComponentProps<SFieldGroupPublicProps>
      's-flex': JSXComponentProps<SFlexPublicProps>
      's-form': JSXComponentProps<SFormPublicProps>
      's-function-source-code': JSXComponentProps<SFunctionSourceCodePublicProps>
      's-icon': JSXComponentProps<SIconPublicProps>
      's-image': JSXComponentProps<SImagePublicProps>
      's-input': JSXComponentProps<SInputPublicProps>
      's-input-number': JSXComponentProps<SInputNumberPublicProps>
      's-input-tags': JSXComponentProps<SInputTagsPublicProps>
      's-item': JSXComponentProps<SItemPublicProps>
      's-json': JSXComponentProps<SJsonPublicProps>
      's-markdown': JSXComponentProps<SMarkdownPublicProps>
      's-menu': JSXComponentProps<SMenuPublicProps>
      's-onlyoffice': JSXComponentProps<SOnlyofficePublicProps>
      's-pagination': JSXComponentProps<SPaginationPublicProps>
      's-popconfirm': JSXComponentProps<SPopconfirmPublicProps>
      's-preview': JSXComponentProps<SPreviewPublicProps>
      's-progress': JSXComponentProps<SProgressPublicProps>
      's-radio': JSXComponentProps<SRadioPublicProps>
      's-row': JSXComponentProps<SRowPublicProps>
      's-schedule-calendar': JSXComponentProps<SScheduleCalendarPublicProps>
      's-scroll': JSXComponentProps<SScrollPublicProps>
      's-select': JSXComponentProps<SSelectPublicProps>
      's-split-pane': JSXComponentProps<SSplitPanePublicProps>
      's-svg': JSXComponentProps<SSvgPublicProps>
      's-switch': JSXComponentProps<SSwitchPublicProps>
      's-table': JSXComponentProps<STablePublicProps>
      's-table-search': JSXComponentProps<STableSearchPublicProps>
      's-tabs': JSXComponentProps<STabsPublicProps>
      's-tag': JSXComponentProps<STagPublicProps>
      's-test': JSXComponentProps<STestPublicProps>
      's-text': JSXComponentProps<STextPublicProps>
      's-title': JSXComponentProps<STitlePublicProps>
      's-tooltip': JSXComponentProps<STooltipPublicProps>
      's-upload': JSXComponentProps<SUploadPublicProps>
      's-warning': JSXComponentProps<SWarningPublicProps>
      's-wrapper': JSXComponentProps<SWrapperPublicProps>
    }
  }
}

export {}
