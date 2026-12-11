# input输入框组件

[Element Plus 输入框组件文档](https://element-plus.org/zh-CN/component/input.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-input v-model="name" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-input v-model="name" />`。
input/base
:::

### other

基础写法：`<s-input v-model="keyword" debounce @debounced-input="loadDocuments" />`。`debounce` 为 `true` 时使用 500 毫秒防抖，也可写 `:debounce="300"` 指定毫秒数。`v-model` 每次输入都立即更新；停止输入后触发一次 `debounced-input(value)`，可在事件处理函数中请求接口。清空时立即触发。若请求可能交错返回，业务层仍需取消旧请求或忽略过期响应。示例同时演示 `rules` 校验：写法与 s-form 一致，`required: true` 时显示红色星号，`trigger: []` 时只在 `ref.validate()` 时校验；`error-mode` 默认 `inline`（底部文案 + 红框），设为 `toast` 时改用顶部 `$toast` 且只在手动校验时提示。

:::demo 展示输入防抖及 Element Plus Input 属性透传。属性：`debounce` 类型 `boolean / number`，可选 `false / true / 毫秒数`，`true` 对应 500ms，`false` 和 `0` 表示立即触发，默认值 `0`；`type`、`show-password` 等继承 `el-input`；`quickOptions` 类型 `array`，默认值 `[]`，快速按钮组默认 `small`。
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

### 通常用法

:::demo
input/usually
:::

### 复合型输入框

:::demo
input/slot
:::

### 封装el-autocomplete的用法

:::demo
input/autocomplete
:::

### 快捷搜索 `search`（默认值 `false`）

设置 `search` 后，搜索按钮显示在输入框内、清空图标右侧。按钮会随输入框的 `size` 或 `height` 调整，默认输入框高度仍为 32px。点击搜索按钮或在输入框按 Enter 会触发 `search(value, event)`；点击 X 清空时默认触发 `search('')`。需要单独处理清空时，添加 `@clear="handleClear"` 即可覆盖默认搜索。基础写法：`<s-input v-model="keyword" search placeholder="搜索工作小组..." @search="handleSearch" />`。

:::demo 属性：`search` 类型 `boolean`，可选值 `true / false`，默认值 `false`；`clearable` 类型 `boolean`，可选值 `true / false`，默认值 `true`。事件：`search(value, event?)`，清空时 `event` 为 `undefined`；`clear()` 可覆盖默认搜索。
input/search
:::

### 上边框标题 `top-title`（默认值：空字符串）

使用 `top-title` 将标题嵌入输入框上边框，由边框为文字留出缺口，禁用时也会保留缺口；原有 `title` 仍显示在左侧前缀。基础写法：`<s-input v-model="maxValue" top-title="X 最大值" width="300" />`。

:::demo 属性：`top-title` 类型 `string`，默认值 `''`；`width` 为通用样式属性，未设置时宽度为 `100%`。
input/top-title
:::

### 属性

|           属性名           | 说明                                                                              | 类型                      | 默认值          |
| :------------------------: | --------------------------------------------------------------------------------- | ------------------------- | --------------- |
|        `inputWidth`        | 输入区宽度，不包含标题、说明和快捷选项；width 仍控制整体                          | string / number           | 自适应          |
|        `modelValue`        | 绑定值                                                                            | any                       | -               |
|      `compTitleStyle`      | 标题前缀组件样式；默认内边距为 `0 8px`，可覆盖                                    | object                    | `{}`            |
|         `topTitle`         | 嵌在输入框上边框的标题，模板中写作 `top-title`                                    | string                    | `''`            |
|        `width / w`         | 通用样式属性，设置输入框宽度                                                      | string / number / boolean | 未设置时 `100%` |
|        `height / h`        | 通用样式属性，设置输入框高度                                                      | string / number / boolean | 未设置          |
|        `maxlength`         | 最大输入长度，超出后截断输入并触发 `$toast` 提示                                  | string / number           | `10`            |
|    `hideMaxLengthError`    | 是否隐藏超出最大长度时的 `$toast` 提示                                            | boolean                   | `false`         |
|    `maxLengthErrorText`    | 自定义超出最大长度时的 `$toast` 提示文案                                          | string                    | `''`            |
|           `size`           | 输入框尺寸                                                                        | string                    | `''`            |
|          `theme`           | 输入框主题                                                                        | string                    | `default`       |
|      `showWordLimit`       | 是否显示字数统计                                                                  | boolean / string          | `false`         |
|       `quickOptions`       | 快速填充的候选值，支持基础值或 `{ label, value, disabled }`                       | array                     | `[]`            |
|      `quickPosition`       | 快速填充组位置，`left` / `right` / `top` / `bottom`                               | string                    | `left`          |
|        `quickAttrs`        | 透传给快速填充按钮组；itemAttrs 覆盖全局 quickFill.itemAttrs，clearable 默认 true | object                    | `{}`            |
|          `block`           | 是否按块级宽度展示                                                                | boolean                   | `false`         |
|      `disPlaceholder`      | 禁用态下显示的占位文案                                                            | string                    | `''`            |
|         `subAttrs`         | 外层容器额外属性                                                                  | object                    | `{}`            |
|       `tooltipAttrs`       | 输入内容溢出提示 tooltip 额外属性                                                 | object                    | `{}`            |
|       `contentAttrs`       | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                 | object                    | `{}`            |
|       `hideTooltip`        | 是否关闭溢出提示                                                                  | boolean                   | `false`         |
|         `options`          | 自动补全候选项，存在时渲染为 `el-autocomplete`                                    | array                     | -               |
|         `content`          | 鼠标移入右侧说明图标时显示的提示内容                                              | string                    | `''`            |
|          `search`          | 是否在清空图标右侧显示搜索按钮，支持点击或 Enter 搜索                             | boolean                   | `false`         |
|         `debounce`         | `debounced-input` 事件的防抖时间；`true` 为 500ms                                 | boolean / number          | `0`             |
|          `rules`           | 校验规则，写法同 s-form；`required: true` 显示星号，`trigger: []` 只手动校验      | array / object            | `[]`            |
|        `errorMode`         | 错误显示方式；`toast` 用顶部 `$toast`，只在手动校验时提示                         | `'inline' / 'toast'`      | `'inline'`      |
| `dangerouslyUseHTMLString` | 是否将右侧说明提示的 `content` 按白名单 HTML 字符串渲染，`false` 时按纯文本       | boolean                   | `true`          |

### 事件

| 事件名            | 说明                                            | 参数                                          |
| ----------------- | ----------------------------------------------- | --------------------------------------------- |
| `search`          | 点击搜索按钮、按 Enter 或在启用搜索时清空输入框 | `(value, event?: MouseEvent / KeyboardEvent)` |
| `debounced-input` | 停止输入后触发，清空时立即触发                  | `(value: any)`                                |
| `clear`           | Element Plus 清空事件，覆盖默认空值搜索         | `()`                                          |
| `quick-select`    | 点击快速填充值时触发                            | `(value, option, index)`                      |

### 方法

| 方法名          | 说明                                                                                       | 参数 |
| --------------- | ------------------------------------------------------------------------------------------ | ---- |
| `validate`      | 触发必填校验并返回是否通过；toast 模式失败时弹顶部提示，传 `{ showMessage: false }` 可静默 | -    |
| `clearValidate` | 清除错误态和错误文案                                                                       | -    |

### 说明

- 默认基于 `el-input` 二次封装，并透传绝大多数 `el-input` 属性。
- 当传入 `options` 时会切换为 `el-autocomplete` 模式。
- 在 `s-form` 内请使用字段的 `required` / `rules`，星号和错误由 `el-form-item` 渲染。
