# preview 文件预览组件

<DocBasicUsage code='<s-preview src="文件地址" />' />

## 使用说明

`s-preview` 支持 TXT、CSV、TSV、JSON、Markdown、PDF、图片、音频、视频、Word、Excel 和 PPT 预览。容器内及弹窗中的 Word、Excel、PPT 预览默认优先尝试只读 OnlyOffice，Document Server 或接口加载失败时自动回退到浏览器端预览；PPT 无法在浏览器端预览时显示无法预览提示。OnlyOffice 插件与 AI 工具默认关闭，可通过 `onlyoffice.plugins`、`onlyoffice.ai` 开启。新标签页中的 Word / Excel 使用浏览器端预览，PPT 使用下载兜底；图片、音频、视频直接打开原文件，JSON 显示格式化文本。Markdown 弹窗及新标签页默认隐藏原始代码，可用工具栏切换。弹窗标题栏用图标下载、切换全屏和打开新标签页，悬停可见文字提示；点击打开新标签页时立即关闭原弹窗。

### 基础用法（mode 默认 inline，download 默认 true）

:::demo 属性 `mode` 可选 `inline / dialog`，默认 `inline`；`download` 可选 `true / false`，默认 `true`。
preview/base
:::

### 弹窗预览（mode 默认 inline）

:::demo 属性 `mode` 可选 `inline / dialog`，默认 `inline`。
preview/dialog
:::

### other

:::demo 切换预览格式、展示方式、下载及全屏按钮。属性 `type` 可选 `auto / txt / csv / tsv / pdf / md / word / excel / ppt / image / audio / video / json`，默认 `auto`；`mode` 可选 `inline / dialog`，默认 `inline`；`download`、`fullscreen` 可选 `true / false`，默认均为 `true`。
preview/other
:::

### Office 预览（onlyoffice 默认 true）

:::demo Word / Excel / PPT 预览优先使用只读 OnlyOffice，加载失败时自动回退；`onlyoffice` 可传 `false` 关闭，或传配置对象。
preview/onlyoffice
:::

### 属性

| 属性           | 说明                                                                                                               | 可选值 / 类型                                                                           | 默认值   |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- | -------- |
| `src`          | 文件地址                                                                                                           | string                                                                                  | 必填     |
| `name`         | 文件名，亦用于识别格式                                                                                             | string                                                                                  | 未设置   |
| `title`        | 弹窗标题                                                                                                           | string                                                                                  | 文件名   |
| `type`         | 预览格式                                                                                                           | `auto / txt / csv / tsv / pdf / md / word / excel / ppt / image / audio / video / json` | `auto`   |
| `mode`         | 展示方式                                                                                                           | `inline / dialog`                                                                       | `inline` |
| `download`     | 在弹窗标题栏显示下载按钮；容器内模式不显示                                                                         | `true / false`                                                                          | `true`   |
| `fullscreen`   | 在弹窗标题栏显示全屏按钮和新标签页入口；打开时关闭弹窗                                                             | `true / false`                                                                          | `true`   |
| `disabled`     | 禁用弹窗的 `open()` 方法                                                                                           | `true / false`                                                                          | `false`  |
| `onlyoffice`   | 容器内及弹窗中的 Word / Excel / PPT 优先使用只读 OnlyOffice，失败自动回退；传对象可配置 Document Server、插件与 AI | `boolean / PreviewOnlyofficeConfig`                                                     | `true`   |
| `width` / `w`  | 预览区宽度                                                                                                         | CSS 长度 / 数字 / 布尔值                                                                | `100%`   |
| `height` / `h` | 预览区高度                                                                                                         | CSS 长度 / 数字 / 布尔值                                                                | `600px`  |

### OnlyOffice 配置

`onlyoffice` 传对象时支持以下字段：

| 字段                | 说明                              | 默认值                   |
| ------------------- | --------------------------------- | ------------------------ |
| `documentServerUrl` | Document Server 地址              | `http://localhost:38080` |
| `jwtSecret`         | JWT 密钥，与 Document Server 一致 | 未设置                   |
| `token`             | 已签发的 JWT，优先于 `jwtSecret`  | 未设置                   |
| `serverHost`        | `localhost` 替换成的主机名        | `host.docker.internal`   |
| `lang`              | 编辑器语言                        | `zh-CN`                  |
| `plugins`           | 是否启用 OnlyOffice 插件          | `false`                  |
| `ai`                | 是否启用 OnlyOffice AI 工具       | `false`                  |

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
