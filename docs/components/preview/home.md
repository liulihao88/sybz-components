# preview 文件预览组件

<DocBasicUsage code='<s-preview src="文件地址" />' />

## 使用说明

`s-preview` 支持 TXT、CSV、TSV、Markdown、PDF、Word 和 Excel 预览。Markdown 弹窗及新标签页默认隐藏原始代码，可用工具栏切换。弹窗模式的“全屏显示”按钮切换全屏，右侧小图标在新标签页显示当前预览；PDF 直接打开原始文件地址。

### 基础用法（mode 默认 inline，download 默认 true）

:::demo 属性 `mode` 可选 `inline / dialog`，默认 `inline`；`download` 可选 `true / false`，默认 `true`。
preview/base
:::

### 弹窗预览（mode 默认 inline）

:::demo 属性 `mode` 可选 `inline / dialog`，默认 `inline`。
preview/dialog
:::

### 其他属性（type 默认 auto）

:::demo 切换预览格式、展示方式、下载及全屏按钮。属性 `type` 可选 `auto / txt / csv / tsv / pdf / md / word / excel`，默认 `auto`；`mode` 可选 `inline / dialog`，默认 `inline`；`download`、`fullscreen` 可选 `true / false`，默认均为 `true`。
preview/other
:::

### 属性

| 属性           | 说明                                                     | 可选值 / 类型                                      | 默认值   |
| -------------- | -------------------------------------------------------- | -------------------------------------------------- | -------- |
| `src`          | 文件地址                                                 | string                                             | 必填     |
| `name`         | 文件名，亦用于识别格式                                   | string                                             | 未设置   |
| `title`        | 弹窗标题                                                 | string                                             | 文件名   |
| `type`         | 预览格式                                                 | `auto / txt / csv / tsv / pdf / md / word / excel` | `auto`   |
| `mode`         | 展示方式                                                 | `inline / dialog`                                  | `inline` |
| `download`     | 在弹窗标题栏显示下载按钮；容器内模式不显示               | `true / false`                                     | `true`   |
| `fullscreen`   | 在弹窗标题栏显示全屏按钮和新标签页入口；容器内模式不显示 | `true / false`                                     | `true`   |
| `disabled`     | 禁用弹窗的 `open()` 方法                                 | `true / false`                                     | `false`  |
| `width` / `w`  | 预览区宽度                                               | CSS 长度 / 数字 / 布尔值                           | `100%`   |
| `height` / `h` | 预览区高度                                               | CSS 长度 / 数字 / 布尔值                           | `600px`  |

### 插槽

| 插槽       | 说明                                       |
| ---------- | ------------------------------------------ |
| `default`  | 弹窗模式的触发内容，点击后打开预览         |
| `fallback` | 不支持预览或加载失败时的提示，提供 `error` |

### Exposes

| 方法      | 说明                               |
| --------- | ---------------------------------- |
| `open()`  | 打开弹框并加载文件，仅弹窗模式生效 |
| `close()` | 关闭弹框，仅弹窗模式生效           |
