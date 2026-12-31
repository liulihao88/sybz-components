# onlyoffice Office 编辑组件

`s-onlyoffice` 通过本地 OnlyOffice Document Server 渲染和编辑 Office 文件，默认隐藏插件与 AI 工具，可通过 `plugins`、`ai` 属性开启。需要本地启动 Document Server 和回调服务；`src` 中的 localhost 会被替换成 Document Server 可访问的宿主机地址。可通过组件实例调用 `getBlob()`、`getText()` 等方法读写内容。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-onlyoffice src="文件地址.docx" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法（editable 默认 true、height 默认 700px、width 默认 100%）

:::demo 本地启动 OnlyOffice 后，直接使用 OnlyOffice 编辑器。
doc/base
:::

::: tip 本地依赖
Document Server 默认 `http://localhost:38080`，JWT 密钥需与容器一致；保存回调和本地上传服务用 `pnpm onlyoffice:server` 启动（默认 3999）。Document Server 需允许私有 IP 才能拉取本地 Office 文件：

```sh
docker exec onlyoffice_documentserver sed -i 's/"allowPrivateIPAddress": false/"allowPrivateIPAddress": true/' /etc/onlyoffice/documentserver/default.json
docker exec onlyoffice_documentserver supervisorctl restart all
```

:::

### 演示文稿（PPTX）

:::demo 使用 test.pptx 打开演示文稿。
doc/pptx
:::

### 电子表格（XLSX）

:::demo 使用 test.xlsx 打开电子表格。
doc/xlsx
:::

### 属性

| 属性                | 说明                                 | 类型                     | 默认值                   |
| ------------------- | ------------------------------------ | ------------------------ | ------------------------ |
| `src`               | Office 文件 文件地址                 | string                   | 未设置                   |
| `file`              | 本地 Office 文件 文件，优先于 src    | File                     | 未设置                   |
| `name`              | 下载文件名                           | string                   | 原文件名                 |
| `editable`          | 是否允许编辑                         | boolean                  | `true`                   |
| `plugins`           | 是否启用 OnlyOffice 插件             | boolean                  | `false`                  |
| `ai`                | 是否启用 OnlyOffice AI 工具          | boolean                  | `false`                  |
| `width` / `w`       | 宽度                                 | CSS 长度 / 数字 / 布尔值 | `100%`                   |
| `height` / `h`      | 高度                                 | CSS 长度 / 数字 / 布尔值 | `700px`                  |
| `documentServerUrl` | Document Server 地址                 | string                   | `http://localhost:38080` |
| `jwtSecret`         | JWT 密钥，与 Document Server 一致    | string                   | 未设置                   |
| `token`             | 已签发的 JWT，优先于 jwtSecret       | string                   | 未设置                   |
| `callbackUrl`       | 保存回调地址，Document Server 可访问 | string                   | 未设置                   |
| `uploadUrl`         | 本地文件上传地址                     | string                   | 未设置                   |
| `proxyUrl`          | 下载代理地址，绕过跨域               | string                   | 未设置                   |
| `serverHost`        | localhost 替换成的主机名             | string                   | `host.docker.internal`   |
| `lang`              | 编辑器语言                           | string                   | `zh-CN`                  |

### 事件

| 事件名     | 说明               | 参数              |
| ---------- | ------------------ | ----------------- |
| `ready`    | 文档加载完成       | —                 |
| `change`   | 内容发生修改       | —                 |
| `download` | Office 文件 已生成 | `blob: Blob`      |
| `error`    | 文件加载或解析失败 | `message: string` |

### 方法

| 方法名     | 说明                                            | 参数 |
| ---------- | ----------------------------------------------- | ---- |
| `download` | 触发下载当前文档，同时触发 `download` 事件      | —    |
| `getBlob`  | 导出当前编辑结果为 Office 文件 Blob，不触发下载 | —    |
| `getText`  | 导出 Office 文件 后提取纯文本                   | —    |
| `openFile` | 打开本地 Office 文件 选择框                     | —    |
| `reload`   | 重新加载当前 `src` / `file`，放弃修改           | —    |
