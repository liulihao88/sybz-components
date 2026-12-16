# input输入框组件

[Element Plus 输入框组件文档](https://element-plus.org/zh-CN/component/input.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-input v-model="name" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 使用 `v-model` 绑定输入值。
input/base
:::

### other

::: other
input/other
:::

### 主题（theme 默认值：default）

:::demo
input/theme
:::

### size 尺寸

:::demo
input/size
:::

### maxlength 最大长度

:::demo
input/maxlength
:::

### 禁用状态

:::demo
input/disabled
:::

### 一键清空

:::demo
input/clearable
:::

### 格式化

:::demo
input/formatter
:::

### 插槽

:::demo
input/slot
:::

### 封装el-autocomplete的用法

:::demo
input/autocomplete
:::

### 快捷搜索 `search`（默认值 `false`）

:::demo `search` 可选 true / false，默认 false；点击按钮、按 Enter 或清空时触发 `search`，`@clear` 可覆盖清空搜索。
input/search
:::

### 属性

|           属性名           | 说明                                                                                                                                        | 类型                      | 默认值                                     |
| :------------------------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------ |
|        `inputAttrs`        | 内部 el-input / el-autocomplete 的属性、事件和样式，同名配置优先于外层；`width` 仅控制输入区，不包含 title、prepend、append、说明和快捷选项 | `SInputAttrs`             | `{}`                                       |
|        `modelValue`        | 绑定值                                                                                                                                      | any                       | -                                          |
|      `compTitleStyle`      | 标题前缀组件样式；默认内边距为 `0 8px`，可覆盖                                                                                              | object                    | `{}`                                       |
|         `topTitle`         | 嵌在输入框上边框的标题，模板中写作 `top-title`                                                                                              | string                    | `''`                                       |
|         `prepend`          | 输入框外前置文本；同名插槽优先，其次为此属性，最后为 `title`                                                                                | string / number           | `''`                                       |
|          `prefix`          | 输入框内前缀文本；同名插槽优先                                                                                                              | string / number           | `''`                                       |
|          `suffix`          | 输入框内后缀文本；同名插槽优先，可与搜索按钮共存                                                                                            | string / number           | `''`                                       |
|          `append`          | 输入框外后置文本；同名插槽优先                                                                                                              | string / number           | `''`                                       |
|        `width / w`         | 通用样式属性，设置输入框宽度                                                                                                                | string / number / boolean | 未设置时 `100%`                            |
|        `height / h`        | 通用样式属性，设置输入框高度                                                                                                                | string / number / boolean | 未设置                                     |
|        `maxlength`         | 最大输入长度，设置后默认显示已输入字数 / 最大字数；超出后截断输入并触发 `$toast` 提示                                                       | string / number           | 未设置（不限制）                           |
|           `size`           | 输入框尺寸                                                                                                                                  | string                    | `''`                                       |
|          `theme`           | 输入框主题                                                                                                                                  | string                    | `default`                                  |
|      `showWordLimit`       | 是否显示字数统计，支持 `true / false / 'true' / 'false'`；可显式关闭                                                                        | boolean / string          | 设置 `maxlength` 时为 `true`，否则 `false` |
|       `quickOptions`       | 快速填充的候选值，支持基础值或 `{ label, value, disabled }`                                                                                 | array                     | `[]`                                       |
|      `quickPosition`       | 快速填充组位置，`left` / `right` / `top` / `bottom`                                                                                         | string                    | `left`                                     |
|        `quickAttrs`        | 透传给快速填充按钮组；itemAttrs 覆盖全局 quickFill.itemAttrs，clearable 默认 true                                                           | object                    | `{}`                                       |
|          `block`           | 是否按块级宽度展示                                                                                                                          | boolean                   | `false`                                    |
|      `disPlaceholder`      | 禁用态下显示的占位文案                                                                                                                      | string                    | `''`                                       |
|         `subAttrs`         | 外层容器额外属性                                                                                                                            | object                    | `{}`                                       |
|       `tooltipAttrs`       | 输入内容溢出提示 tooltip 额外属性                                                                                                           | object                    | `{}`                                       |
|       `contentAttrs`       | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                                                                           | object                    | `{}`                                       |
|       `hideTooltip`        | 是否关闭溢出提示                                                                                                                            | boolean                   | `false`                                    |
|         `options`          | 自动补全候选项，存在时渲染为 `el-autocomplete`                                                                                              | array                     | -                                          |
|         `content`          | 鼠标移入右侧说明图标时显示的提示内容                                                                                                        | string                    | `''`                                       |
|          `search`          | 是否在清空图标右侧显示搜索按钮，支持点击或 Enter 搜索                                                                                       | boolean                   | `false`                                    |
|         `debounce`         | `debounced-input` 事件的防抖时间；`true` 为 500ms                                                                                           | boolean / number          | `0`                                        |
|          `rules`           | 校验规则，写法同 s-form；`required: true` 显示星号，`trigger: []` 只手动校验                                                                | array / object            | `[]`                                       |
|        `errorMode`         | 错误显示方式；`toast` 用顶部 `$toast`，只在手动校验时提示                                                                                   | `'inline' / 'toast'`      | `'inline'`                                 |
| `dangerouslyUseHTMLString` | 是否将右侧说明提示的 `content` 按白名单 HTML 字符串渲染，`false` 时按纯文本                                                                 | boolean                   | `true`                                     |

### 事件

| 事件名            | 说明                                            | 参数                                          |
| ----------------- | ----------------------------------------------- | --------------------------------------------- |
| `search`          | 点击搜索按钮、按 Enter 或在启用搜索时清空输入框 | `(value, event?: MouseEvent / KeyboardEvent)` |
| `debounced-input` | 停止输入后触发，清空时立即触发                  | `(value: any)`                                |
| `clear`           | Element Plus 清空事件，覆盖默认空值搜索         | `()`                                          |
| `quick-select`    | 点击快速填充值时触发                            | `(value, option, index)`                      |

### 插槽

| 插槽名    | 说明                                            |
| --------- | ----------------------------------------------- |
| `prepend` | 输入框外前置内容，覆盖 `prepend` 属性及 `title` |
| `prefix`  | 输入框内前缀内容，覆盖 `prefix` 属性            |
| `suffix`  | 输入框内后缀内容，覆盖 `suffix` 属性            |
| `append`  | 输入框外后置内容，覆盖 `append` 属性            |

### 方法

| 方法名          | 说明                                                                                       | 参数 |
| --------------- | ------------------------------------------------------------------------------------------ | ---- |
| `validate`      | 触发必填校验并返回是否通过；toast 模式失败时弹顶部提示，传 `{ showMessage: false }` 可静默 | -    |
| `clearValidate` | 清除错误态和错误文案                                                                       | -    |
