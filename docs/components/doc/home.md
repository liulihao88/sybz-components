# doc 本地 Word 编辑组件

`s-doc` 基于 canvas-editor 在浏览器本地导入、编辑和导出 DOCX，支持文字格式、段落样式、对齐、列表、表格、打印等常用能力，右侧目录可展开收起并点击跳转。导入和导出由编辑器模型重建，复杂的表格、页眉页脚、目录页码等版式不保证与原文件逐页完全一致。可通过组件实例调用 `getBlob()`、`getText()` 等方法读写内容。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-doc src="文件地址.docx" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法（editable 默认 true、height 默认 700px、width 默认 100%）

:::demo 使用上传的 DOCX 样例；选中文字可设置格式，顶部可打开本地文件并下载。
doc/base
:::

### 属性

| 属性           | 说明                       | 类型                     | 默认值   |
| -------------- | -------------------------- | ------------------------ | -------- |
| `src`          | DOCX 文件地址              | string                   | 未设置   |
| `file`         | 本地 DOCX 文件，优先于 src | File                     | 未设置   |
| `name`         | 下载文件名                 | string                   | 原文件名 |
| `editable`     | 是否允许编辑               | boolean                  | `true`   |
| `width` / `w`  | 宽度                       | CSS 长度 / 数字 / 布尔值 | `100%`   |
| `height` / `h` | 高度                       | CSS 长度 / 数字 / 布尔值 | `700px`  |

### 事件

| 事件名     | 说明               | 参数              |
| ---------- | ------------------ | ----------------- |
| `ready`    | 文档加载完成       | —                 |
| `change`   | 内容发生修改       | —                 |
| `download` | DOCX 已生成        | `blob: Blob`      |
| `error`    | 文件加载或解析失败 | `message: string` |

### 方法

| 方法名     | 说明                                       | 参数 |
| ---------- | ------------------------------------------ | ---- |
| `download` | 触发下载当前文档，同时触发 `download` 事件 | —    |
| `getBlob`  | 导出当前编辑结果为 DOCX Blob，不触发下载   | —    |
| `getText`  | 获取当前文档的纯文本                       | —    |
| `openFile` | 打开本地 DOCX 选择框                       | —    |
| `reload`   | 重新加载当前 `src` / `file`，放弃修改      | —    |
