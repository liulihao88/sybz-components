# doc 本地 Word 编辑组件

`s-doc` 在浏览器本地读取 DOCX，按原文件排版预览。原有文字片段可直接在页面修改；复杂段落也可在右侧分别修改。下载时只替换原文档的文字节点，保留表格、段落、字体和其他 OOXML 结构；不支持新增段落、修改文字格式或保证不同字体环境下逐页完全一致。可通过组件实例调用 `getBlob()`、`getText()`、`setRunText()` 等方法读写内容。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-doc src="文件地址.docx" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法（editable 默认 true、height 默认 700px、width 默认 100%）

:::demo 使用上传的 DOCX 样例；右侧选择文字片段编辑，顶部可打开本地文件并下载。
doc/base
:::

### 属性

| 属性           | 说明                       | 类型                     | 默认值   |
| -------------- | -------------------------- | ------------------------ | -------- |
| `src`          | DOCX 文件地址              | string                   | 未设置   |
| `file`         | 本地 DOCX 文件，优先于 src | File                     | 未设置   |
| `name`         | 下载文件名                 | string                   | 原文件名 |
| `editable`     | 是否允许修改现有文字片段   | boolean                  | `true`   |
| `width` / `w`  | 宽度                       | CSS 长度 / 数字 / 布尔值 | `100%`   |
| `height` / `h` | 高度                       | CSS 长度 / 数字 / 布尔值 | `700px`  |

### 事件

| 事件名     | 说明               | 参数              |
| ---------- | ------------------ | ----------------- |
| `ready`    | 文档加载完成       | —                 |
| `change`   | 文字发生修改       | —                 |
| `download` | DOCX 已生成        | `blob: Blob`      |
| `error`    | 文件加载或解析失败 | `message: string` |

### 方法

| 方法名          | 说明                                                                        | 参数                             |
| --------------- | --------------------------------------------------------------------------- | -------------------------------- |
| `download`      | 触发下载当前文档，同时触发 `download` 事件                                  | —                                |
| `getBlob`       | 生成修改后的 DOCX Blob，不触发下载                                          | —                                |
| `getText`       | 获取纯文本，段落之间用换行分隔                                              | —                                |
| `getParagraphs` | 获取段落及文字片段副本                                                      | —                                |
| `setRunText`    | 替换指定文字片段，触发 `change` 并刷新预览；`editable=false` 时返回 `false` | `paragraphIndex, runIndex, text` |
| `openFile`      | 打开本地 DOCX 选择框                                                        | —                                |
| `reload`        | 重新加载当前 `src` / `file`，放弃未保存的修改                               | —                                |
