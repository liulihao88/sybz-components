# dialog(弹出框)组件

[https://element-plus.org/zh-CN/component/dialog.html](https://element-plus.org/zh-CN/component/dialog.html)

移动端默认收紧顶部间距和标题栏内边距，弹框宽度接近视口，并禁用拖拽。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-dialog v-model="isShow">内容</s-dialog>' />

## 属性事件插槽简介

<ApiIntro />

:::test-demo **测试示例**：异步确认/取消、错误事件、嵌套回车、窗口状态事件与 extra/footerLeft。
dialog/local
:::

### 基础用法

:::demo 展示基础用法。基础写法：`<s-dialog title="基础dialog" sub-title="这是一段颜色稍淡的二级标题" v-model="isShow">内容</s-dialog>`。属性：`title` 类型 `string`，默认值 `'提示'`；`subTitle` 类型 `string`，默认值 `''`。
dialog/base
:::

### other

::: other
dialog/other
:::

### 抽屉式(drawer)用法

设置 `mode="drawer"` 时，`s-dialog` 会按抽屉方式展示。`mode` 的可选值是 `dialog` 和 `drawer`，默认值是 `dialog`。设置 `width` 可以控制抽屉宽度，`width` 支持 `string` 和 `number`，默认值是 `''`；移动端未设置时默认 `100vw`。

:::demo 展示抽屉式用法配置。基础写法：`<s-dialog v-model="isShow" title="抽屉式 dialog" mode="drawer" width="1200"></s-dialog>`。属性：`mode` 可选 `dialog / drawer`，默认值 `dialog`；`width` 类型 `string / number`，默认值 `''`。
dialog/drawer
:::

#### drawer 配合 fillSlot

`fillSlot` 的可选值是 `true` 和 `false`，默认值是 `false`。

:::demo 展示插槽内容定制。基础写法：`<s-dialog title="基础dialog" v-model="isShow" fillSlot mode="drawer"></s-dialog>`。属性：`fillSlot` 可选 `true / false`，默认值 `false`；`mode` 可选 `dialog / drawer`，默认值 `dialog`。
dialog/drawerFillSlot
:::

### 主题（theme 默认值：default）

:::demo
dialog/theme
:::

### 插槽

:::demo 展示 header、sub-title、extra、footerLeft、footer 插槽。
dialog/slot
:::

### 弹框form表单

:::demo 展示表单场景。基础写法：`<s-dialog ref="dialogRef" title="弹框form表单" v-model="isShow" @confirm="confirm"></s-dialog>`。属性：`title` 类型 `string`，默认值 `'提示'`。
dialog/dialogForm
:::

### 自动给确认按钮加loading

dialog组件如果把@confirm换成:confirm, 那么子组件会优先处理属性confirm, 并在方法执行期间加载loading。confirm方法支持返回Promise、thenable或普通值；普通值会在组件内部转换为Promise，方法执行完成或抛出异常后都会自动结束loading。

:::demo 展示自动给确认按钮加loading配置。基础写法：`<s-dialog v-model="isShow" :confirm="confirm"></s-dialog>`。
dialog/confirmLoading
:::

### 内部高度占满100%: fillSlot

:::demo 展示插槽内容定制。基础写法：`<s-dialog title="基础dialog" v-model="isShow" fillSlot></s-dialog>`。插槽：按示例中的插槽名定制内容。
dialog/fillSlot
:::

### 语义样式（variant 默认值：default）

设置 `variant` 可以快速应用对话框的语义样式。删除场景可使用 `target` 自动生成带危险标签的标准提示：`<s-dialog v-model="visible" variant="delete" target="机器之心公众号" />`。`variant` 可选 `default / delete / warning`，默认值是 `default`；`target` 类型 `string`，默认值未设置；`delete` 默认标题为“删除确认”、确认按钮文字为“删除”，`warning` 默认标题为“警告”。传入默认插槽时优先展示自定义正文。

:::demo 展示 `default`、`delete` 和 `warning` 三种语义样式。属性：`variant` 可选 `default / delete / warning`，默认值 `default`；`target` 类型 `string`，默认值未设置；`title` 类型 `string`，默认值由 `variant` 决定；`confirmText` 类型 `string`，默认值由 `variant` 决定。
dialog/variant
:::

### 标题追加内容（append 默认无内容）

简单文本可直接用 `append="草稿"` 显示在主标题后，样式与 `sub-title` 一致；也可直接写 `append='状态 <s-tag>草稿</s-tag>'`，或使用 `<template #append>`。同时传入属性和插槽时，插槽优先。副标题仍显示在下一行。主标题、副标题、`append` 及 `header` 插槽中的文字可按浏览器原生方式选中复制，标题栏空白处仍可拖动。`title` 类型为 `string`，默认值为 `'提示'`；`subTitle` 和 `append` 均为字符串，默认值为 `''`。`append` 插槽无参数；使用 `header` 自定义整个标题内容区时，属性和插槽都不生效。

:::demo 点击标题后的添加按钮更新正文计数，append 与主标题底部对齐。
dialog/append
:::

### 全局默认配置

dialog 支持在 `app.use` 的第二个参数里配置全局默认值，写法和 Element Plus 的全局配置保持一致。

```js
app.use(SybzComponents, {
  theme: 'chenghua',
  dialog: {
    hideHeaderIcon: true,
  },
})
```

### 内容区加载（loading 默认值：false）

直接设置 `loading` 可在内容区域显示加载状态，标题和底部按钮保持可见；`mode="drawer"` 时也适用。基础写法：`<s-dialog v-model="isShow" :loading="loading">内容</s-dialog>`。确认按钮的加载状态仍由 `confirmAttrs.loading` 或 `confirm` 属性控制。

:::demo 属性：`loading` 类型 `boolean`，可选值 `true / false`，默认值 `false`；`mode` 可选 `dialog / drawer`，默认值 `dialog`。
dialog/contentLoading
:::

### 自定义高度（height 默认值：未设置）

`height` 控制整个弹窗或抽屉的高度，包含标题、内容和底部按钮；内容超出时在正文区域滚动。基础写法：`<s-dialog v-model="isShow" :height="420">内容</s-dialog>`。数字及数字字符串按 px 处理，也支持 `vh`、`%` 和 `calc()` 等 CSS 长度。设置高度的弹窗会垂直居中，最高为 `calc(100dvh - 10px)`；抽屉最高为 `100dvh`。与 `maximizeHeight` 同时设置时以 `height` 为准，`fullscreen` 时忽略 `height`。

:::demo 属性：`height` 类型 `string | number`，默认值未设置；`mode` 可选 `dialog / drawer`，默认值 `dialog`。
dialog/height
:::

### 属性

|          属性名          | 说明                                                                                                                   | 类型                                          | 默认值    |
| :----------------------: | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | --------- |
|      headerActions       | 关闭按钮左侧平铺最小化 / 全屏按钮；最小化保留遮罩和内容状态，仅 dialog 模式                                            | boolean                                       | false     |
| dangerouslyUseHTMLString | title、append、subTitle、extra、footerLeft 统一解析 HTML 和已注册组件标签；false 显示纯文本                            | boolean                                       | true      |
|          title           | 顶部title                                                                                                              | string                                        | 提示      |
|         subTitle         | 顶部二级标题，显示在 title 下方，支持白名单 HTML 与已注册组件标签                                                      | string                                        | ''        |
|          append          | 主标题追加内容，支持 HTML 与组件标签，样式与 `subTitle` 一致；同名插槽优先                                             | string                                        | ''        |
|          extra           | 标题栏右侧额外内容，位于关闭 / 窗口操作按钮左侧；支持 HTML 与组件标签；extra 插槽优先                                  | string                                        | ''        |
|          width           | 弹框宽度；当 `mode="drawer"` 时用于控制抽屉宽度                                                                        | string / number                               | ''        |
|          height          | 整个弹窗或抽屉的高度，数字按 px 处理，内容超出时正文滚动                                                               | string / number                               | -         |
|           mode           | 展示形态，可选 `dialog` / `drawer`                                                                                     | string                                        | `dialog`  |
|           size           | 尺寸，可选 `mini` / `small` / `default` / `large`；控制标题栏、正文和底部间距及按钮尺寸，mini 的底部按钮默认使用 small | string                                        | `default` |
|         loading          | 是否在内容区域显示加载状态                                                                                             | boolean                                       | `false`   |
|        bodyStyle         | 内容区样式，可用 `{ padding: 0 }` 取消默认内边距                                                                       | object                                        | `{}`      |
|         variant          | 语义样式，可选 `default` / `delete` / `warning`                                                                        | string                                        | `default` |
|          target          | 删除场景中要操作的目标名称                                                                                             | string                                        | -         |
|      hideHeaderIcon      | 是否隐藏顶部默认icon                                                                                                   | boolean                                       | false     |
|      headerGradient      | 是否使用主题色渐变标题栏；默认 false 为白色背景                                                                        | boolean                                       | false     |
|        cancelText        | 取消按钮文本                                                                                                           | string                                        | 取消      |
|       confirmText        | 确认按钮文本                                                                                                           | string                                        | 确认      |
|          footer          | 是否显示底部操作按钮                                                                                                   | object                                        | -         |
|        showFooter        | 是否显示底部操作按钮                                                                                                   | boolean                                       | true      |
|        footerLeft        | 底部左侧内容，保留默认取消 / 确认按钮；支持 HTML 与组件标签；footerLeft 插槽优先                                       | string                                        | ''        |
|        showCancel        | 是否显示取消按钮                                                                                                       | boolean <s-tip content="true\|false"></s-tip> | true      |
|       showConfirm        | 是否显示确认按钮                                                                                                       | boolean                                       | true      |
|       confirmAttrs       | 确认按钮的属性                                                                                                         | object                                        | {}        |
|       cancelAttrs        | 取消按钮的属性                                                                                                         | object                                        | {}        |
|     destroy-on-close     | 当关闭 Dialog 时，销毁其中的元素；s-dialog 默认 true                                                                   | boolean                                       | true      |
|        fullscreen        | 是否为全屏Dialog                                                                                                       | boolean                                       | false     |
|      maximizeHeight      | 是否尽量占满视口高度，上下各保留16px                                                                                   | boolean                                       | false     |
|      enableConfirm       | 是否允许使用enter回车键执行confirm事件                                                                                 | boolean                                       | true      |
|    closeOnClickModal     | 是否允许点击模态框关闭弹框                                                                                             | boolean                                       | true      |
|         confirm          | 绑定确认按钮的方法；支持 Promise / thenable，执行期间确认按钮自动 loading                                              | Function                                      | -         |
|          cancel          | 绑定取消按钮的方法；支持 Promise / thenable，执行期间取消按钮自动 loading                                              | Function                                      | -         |
|         fillSlot         | 是否让默认slot内容区撑满dialog body高度, 并由slot内部自行处理滚动                                                      | boolean                                       | false     |

回车确认（`enableConfirm` 默认 `true`）只由最顶层弹窗处理；焦点位于其他弹窗或页面控件时不会触发。以下场景也不会触发：输入法组词中的回车；`textarea`、`contenteditable` 中用于换行的回车；按钮、链接等自身有回车行为的元素上按下回车；`s-select`、日期面板等弹层展开时的回车；异步确认进行中、确认按钮禁用或隐藏时；按住回车产生的重复事件。业务代码在回车事件上调用 `preventDefault()` 后同样不会触发确认。

### 事件

|      事件名       | 说明                                               | 参数                                              |
| :---------------: | -------------------------------------------------- | ------------------------------------------------- |
|      confirm      | 点击确认按钮或按回车触发；未绑定 `:confirm` 时触发 | `(event?: Event)`                                 |
|      cancel       | 点击取消按钮触发；未绑定 `:cancel` 时触发          | `(event?: Event)`                                 |
|       error       | `:confirm` 或 `:cancel` 异步方法抛错时触发         | `(error: unknown, action: 'confirm' \| 'cancel')` |
| update:fullscreen | 通过标题栏按钮切换全屏时触发                       | `(value: boolean)`                                |
| update:minimized  | 最小化或恢复时触发                                 | `(value: boolean)`                                |

使用 `:confirm` / `:cancel` 或监听 `confirm` / `cancel` 时，组件不会自动关闭，需要业务自行更新 `v-model`。

### 方法

|      方法名      | 说明                             |
| :--------------: | -------------------------------- |
|     minimize     | 最小化弹窗，仅 dialog 模式有效   |
|     restore      | 恢复最小化弹窗                   |
| toggleFullscreen | 切换全屏状态，仅 dialog 模式有效 |

通过组件 ref 调用。

### Slots

|   插槽名   | 说明                                                       |
| :--------: | ---------------------------------------------------------- |
|   header   | 替换主标题和副标题，默认 icon 仍保留；使用后 append 不生效 |
|   append   | 在主标题后追加内容，与标题同行，不影响副标题；无插槽参数   |
|   extra    | 标题栏右侧内容，位于关闭 / 窗口操作按钮左侧；无插槽参数    |
| headerIcon | 对话框标题左侧 icon 内容                                   |
| sub-title  | 自定义副标题，优先于 `subTitle` 属性；`header` 插槽优先    |
| footerLeft | 底部左侧内容，保留默认取消 / 确认按钮；无插槽参数          |
|   footer   | 替换整个底部操作区，包括 footerLeft 与默认按钮             |
|   target   | 删除场景中目标名称的自定义内容                             |
