# Sybz Components

<p>
  <img src="./docs/public/img/logo.svg" alt="Sybz Components" width="88" />
</p>

> 基于 Vue 3 + Element Plus 的业务组件库。把项目中高频出现的表单、表格、弹窗、筛选、布局、提示、图表等能力沉淀为可复用组件，同时提供常用工具函数和自定义指令，帮助后台系统更快落地。

[![npm](https://img.shields.io/npm/v/sybz-components?label=sybz-components)](https://www.npmjs.com/package/sybz-components)
[![utils](https://img.shields.io/npm/v/@sybz-components/utils?label=@sybz-components/utils)](https://www.npmjs.com/package/@sybz-components/utils)
[![Vue](https://img.shields.io/badge/Vue-3.x-42b883)](https://vuejs.org/)
[![Element Plus](https://img.shields.io/badge/Element%20Plus-2.x-409eff)](https://element-plus.org/)

## Codex Skills

组件库随 npm 包暴露 `skills/sybz-components`，可安装为 Codex skill，用来指导 Codex 优先使用当前组件库、工具函数和主题规范。

安装组件库后执行：

```sh
node node_modules/sybz-components/scripts/install-sybz-skill.mjs
```

在当前仓库内也可以执行：

```sh
pnpm skills:install
```

安装后可在 Codex 中这样使用：

```txt
使用 $sybz-components 把这个页面改成 sybz-components 组件库写法
```

在 Vue 3 项目中使用该 skill 开发或迁移页面时，Codex 会检查项目依赖，自动安装缺少的 `sybz-components`、`@sybz-components/utils` 和 `element-plus`，并补齐应用入口的组件注册与样式引入。无需先手动执行下方的组件库安装命令。

## 在线文档

- 文档地址：[https://liulihao88.github.io/sybz-components/](https://liulihao88.github.io/sybz-components/)
- 组件总览：[组件文档](https://liulihao88.github.io/sybz-components/components/)
- 快速体验：[Button 示例](https://liulihao88.github.io/sybz-components/components/button/home)

## 项目特色

- 基于真实业务沉淀：组件来自实际项目中的通用场景，不只是 Element Plus 的简单换皮。
- 默认兼容，按需收敛：一次 `app.use(SybzComponents)` 即可注册组件、内置指令和 Element Plus 图标，也可以关闭部分全局能力，减少安装副作用。
- 统一默认配置：支持在安装时传入全局默认属性，例如 `theme`、`size`、组件级默认配置等。
- 主题扩展：内置 `chenghua` 主题样式，适合在同一套组件里快速切换业务视觉风格。
- 表格能力增强：提供 `STable` 相关类型和配置能力，适合复杂后台表格场景。
- 工具函数配套：`@sybz-components/utils` 提供提示、格式化、校验、复制、节流、防抖等常用方法。
- 文档驱动开发：每个组件都有独立示例，便于查看属性、默认值、不同主题和交互效果。

## 安装

推荐使用 `pnpm` 安装组件库和基础 peer 依赖：

```sh
pnpm add sybz-components element-plus
```

也可以使用 `bun`、`npm`：

```sh
bun add sybz-components element-plus
```

```sh
npm install sybz-components element-plus
```

如果使用 `SChart`、`objectLine`、`quotaPie`、`countBar` 等图表组件，再安装：

```sh
pnpm add echarts
```

```sh
bun add echarts
```

```sh
npm install echarts
```

```sh
yarn add echarts
```

如需使用工具函数包（和组件库一致，`vue`、`element-plus` 作为 peer 依赖，由宿主项目提供）：

```sh
pnpm add @sybz-components/utils
```

使用其他包管理器安装工具函数包：

```sh
bun add @sybz-components/utils
```

```sh
npm install @sybz-components/utils
```

```sh
yarn add @sybz-components/utils
```

## 浏览器兼容

组件库产物默认按 **Chrome 60+** 构建，同时兼顾 Safari 12+、Firefox 60+、Edge 79+。组件库已内置以下兼容处理，业务项目引用后无需再为组件库单独配置 Babel、PostCSS 或 `core-js`：

- **JS 语法降级**：Vite/esbuild 按 `chrome60` 编译 `?.`、`??`、class fields、私有字段、逻辑赋值等语法；`.vue` 编译产物还会经过 Babel `preset-env` 二次兜底，避免高版本语法漏进最终包。
- **运行时 API**：主入口会自动引入 `core-js/stable`，并补齐 `ResizeObserver`、`AbortController` 等 Chrome 60 缺失的 API，不会再出现 `AbortController is not defined`、`ResizeObserver is not defined` 一类报错。
- **按需/子路径引入**：`dist/components/*.js`、`dist/charts/*.js` 会自动带上 `dist/polyfill.js`；也可以显式引入：

  ```js
  import 'sybz-components/polyfill'
  ```

- **CSS 兼容**：PostCSS（`postcss-preset-env` + Autoprefixer）会处理厂商前缀、`:is()`、`inset`、静态 `color-mix()`、`dvh`/`dvw` 回退等；含 `:focus-visible`/`:where()`/`:has()` 的选择器列表会拆成独立规则，避免 Chrome 60 因一个不支持的选择器把同组 `:hover`/`:focus` 规则一起丢掉；`@layer` 存在时会由 `postcss-cascade-layers` 转成兼容写法。
- **工具函数包**：`@sybz-components/utils` 源码也已按 `chrome60` 构建；如果项目单独使用它，请确保升级到包含该构建的版本。

发布前会执行产物校验：

```sh
pnpm check:compat
```

该命令会扫描 `dist` 的核心产物，发现 `?.`、`??`、class fields、私有字段、`import.meta`、高版本正则等 Chrome 60 无法解析的语法时直接失败，避免兼容性回归。`markdown`/`mermaid` 等可选重组件的懒加载 chunk 和 UMD 单文件会自动跳过，并在输出中提示。

### 让整个项目兼容（Vite）

组件库只能保证自己的代码；业务项目自己的 `.ts/.vue/.css` 仍然由宿主构建处理。Vite 项目请在 `sybzVitePlugins` 中开启 `compat`：

```sh
pnpm add -D @vitejs/plugin-legacy
```

如果项目未安装 `terser`，同时安装 `terser`（`plugin-legacy` 的 peer 依赖）。

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { sybzVitePlugins } from '@sybz-components/utils/vite'

export default defineConfig({
  plugins: [vue(), sybzVitePlugins({ compat: true })],
})
```

开启后会统一处理：

- `build.target` / `build.cssTarget` / `optimizeDeps` 目标改为 Chrome 60。
- 自动注入 `@vitejs/plugin-legacy`，生成 `nomodule` / SystemJS 的 legacy 产物。Chrome 60 不支持原生 ESM，这一步是必需的，只改 `build.target` 不够。
- 自动注入 PostCSS 兼容插件，处理业务 CSS 的前缀、`:is()`、`:focus-visible` 选择器列表、`dvh`、`inset` 等。

`@vitejs/plugin-legacy` 需要与 Vite 大版本匹配：Vite 5 用 `^5`，Vite 6 用 `^6`，Vite 7 用 `^7`（`rolldown-vite` 需在实际项目验证）。

如果项目已有 `postcss.config`，预设会跳过自动注入并给出提示，此时手动合并：

```js
const { createSybzCompatPostcssPlugins } = require('@sybz-components/utils/postcss')

module.exports = {
  plugins: [...createSybzCompatPostcssPlugins(), ...otherPlugins],
}
```

> 说明：`color-mix()` 使用 CSS 变量、`:where()`、`:has()`、`:focus-visible` 本身、`@scope`、`@property`、`@container`、flex `gap`、`aspect-ratio`、`clamp()` 等能力无法在不改变语义的前提下降级，Chrome 60 中会按浏览器默认行为忽略或降级展示；`markdown`（mermaid/katex）、`json`（codemirror）、`documentPreview`/`preview` 等可选重组件依赖现代浏览器能力，建议在现代浏览器使用。Chrome 60 不支持原生 ESM，请通过构建工具打包引用；UMD 单文件会包含全部可选重组件，不建议在 Chrome 60 直接加载。`echarts` 为外部依赖，使用图表组件时需宿主项目同时按 Chrome 60 目标构建 `echarts`。

## 更新组件库

更新 `sybz-components`：

```sh
pnpm add sybz-components@latest
```

```sh
bun add sybz-components@latest
```

```sh
npm install sybz-components@latest
```

```sh
yarn add sybz-components@latest
```

同时更新组件库和工具函数包：

```sh
pnpm add sybz-components@latest @sybz-components/utils@latest
```

```sh
bun add sybz-components@latest @sybz-components/utils@latest
```

```sh
npm install sybz-components@latest @sybz-components/utils@latest
```

```sh
yarn add sybz-components@latest @sybz-components/utils@latest
```

## 快速上手

在入口文件中注册 Element Plus 和 Sybz Components：

```ts
// main.ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import SybzComponents from 'sybz-components'
import 'sybz-components/style.css'
import App from './App.vue'

const app = createApp(App)

app.use(ElementPlus)
app.use(SybzComponents)
app.mount('#app')
```

然后在任意 Vue 文件中直接使用组件：

```vue
<template>
  <s-button type="primary">新建任务</s-button>
  <s-title title="任务列表" />
  <s-empty description="暂无数据" />
</template>
```

### 按需引入组件

如果只使用少量组件，可以从包入口按名称导入并注册：

```ts
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import { SButton, STitle } from 'sybz-components'
import 'element-plus/dist/index.css'
import App from './App.vue'

const app = createApp(App)
app.use(ElementPlus)
app.use(SButton)
app.use(STitle)
app.mount('#app')
```

具名导出指向各组件独立入口，按需引入组件代码、组件样式和共用基础样式，无需再引入 `sybz-components/style.css`。也可使用 `sybz-components/components/button` 等子路径，业务组件支持 `components/company/baseHeader`。不要同时注册全量插件和按需组件。图表组件继续使用 `sybz-components/charts/*` 和 `sybz-components/charts/style.css`。

## 全局默认配置

安装组件库时可以传入默认配置，减少业务页面中的重复属性：

```ts
app.use(SybzComponents, {
  theme: 'chenghua',
  size: 'large',
  button: {
    type: 'primary',
  },
  tooltip: {
    showAfter: 500,
  },
})
```

常用全局配置：

| 配置项    | 说明                                            | 示例                  |
| --------- | ----------------------------------------------- | --------------------- |
| `theme`   | 组件主题                                        | `'chenghua'`          |
| `size`    | 组件尺寸                                        | `'default'`           |
| `device`  | 设备适配模式；默认 `pc`，可选 `auto` / `mobile` | `'mobile'`            |
| `button`  | Button 默认属性                                 | `{ type: 'primary' }` |
| `table`   | Table 默认属性                                  | `{ stripe: true }`    |
| `dialog`  | Dialog 默认属性                                 | `{ width: '520px' }`  |
| `tooltip` | Tooltip 默认属性                                | `{ effect: 'light' }` |

更多配置请查看 [类型定义](./packages/types/index.ts)。

## 移动端适配

默认按 PC 端展示，不会随视口宽度自动切换。通过 `device` 配置适配模式：

- `pc`：默认，PC 端
- `auto`：按 `(max-width: 768px)` 视口宽度自动判断
- `mobile`：强制移动端

```ts
app.use(SybzComponents, {
  device: 'mobile',
})
```

也可以在局部子树配置，或通过 `useMobile()` 读取当前状态：

```vue
<s-config-provider device="mobile">
  <s-input v-model="value" />
</s-config-provider>
```

```ts
import { useMobile } from 'sybz-components'

const { isMobile } = useMobile()
```

移动端默认行为包括：输入类组件宽度 100%、s-select 上下快速切换按钮默认隐藏、表单单列并默认顶部标签、弹框顶部间距收紧且禁用拖拽、抽屉默认占满宽度、表格/分页使用紧凑分页、描述列表默认单列、标签页与卡片间距收紧、菜单占满宽度且不启用悬停展开、tooltip 未显式指定 trigger 时点击触发。显式传入的 `width`、`showQuick` 等属性仍优先。

## 可选全局能力

默认安装行为会注册内置指令和 Element Plus 图标别名。如果项目已经自行管理这些能力，可以在安装时关闭：

```ts
app.use(SybzComponents, {
  registerDirectives: false,
  registerElementPlusIcons: false,
})
```

| 配置项                     | 说明                                                  | 默认值 |
| -------------------------- | ----------------------------------------------------- | ------ |
| `registerDirectives`       | 是否注册 `v-copy`、`v-focus`、`v-throttle` 等内置指令 | `true` |
| `registerElementPlusIcons` | 是否全局注册 `el-icon-*` 格式的 Element Plus 图标别名 | `true` |

## Peer 依赖说明

组件库和 `@sybz-components/utils` 的 peer 依赖只保留宿主项目必须提供的基础运行时：`vue` 和 `element-plus`。`@element-plus/icons-vue`、`@vueuse/core` 由组件库依赖自动安装；`echarts` 属于功能型依赖，仅在使用图表能力时由宿主项目按需安装。

## 常用组件

| 分类       | 组件                                                                             |
| ---------- | -------------------------------------------------------------------------------- |
| 基础组件   | `SButton`、`SInput`、`SInputNumber`、`SSelect`、`SCheckbox`、`SRadio`、`SSwitch` |
| 数据展示   | `STable`、`STag`、`STooltip`、`SDescriptions`、`SEmpty`、`SImage`                |
| 反馈组件   | `SDialog`、`SDrawer`、`SPopconfirm`、`SWarning`、`SProgress`                     |
| 布局组件   | `SCard`、`SRow`、`SFlex`、`SItem`、`SWrapper`、`SSplitPane`                      |
| 业务组件   | `SChart`、`SDatePicker`、`SBuildTime`、`SCompTitle`                              |
| 图标与源码 | `SIcon`、`SSvg`、`SFunctionSourceCode`                                           |

完整示例请访问 [组件文档](https://liulihao88.github.io/sybz-components/components/)。

## 工具函数

工具函数独立发布在 `@sybz-components/utils`，可以按需引入：

```ts
import { $toast, clone, debounce, throttle } from '@sybz-components/utils'

$toast('保存成功')

const nextData = clone(data)
const handleSearch = debounce(() => {
  // 执行搜索
}, 300)
```

也可以挂载到 Vue 全局属性：

```ts
import * as utils from '@sybz-components/utils'

Object.keys(utils).forEach((key) => {
  app.config.globalProperties[key] = utils[key]
})
```

在组件中通过 `proxy` 使用：

```ts
import { getCurrentInstance } from 'vue'

const { proxy } = getCurrentInstance()!

proxy.$toast('操作成功')
```

## 自定义指令

注册 `SybzComponents` 后，内置指令可直接使用：

| 指令            | 说明                   | 示例                                            |
| --------------- | ---------------------- | ----------------------------------------------- |
| `v-copy`        | 复制文本，默认双击触发 | `<span v-copy="'hello'">双击复制</span>`        |
| `v-focus`       | 自动聚焦输入框         | `<s-input v-focus />`                           |
| `v-number`      | 限制输入为数字         | `<input v-number min="1" max="99" />`           |
| `v-throttle`    | 节流事件               | `<button v-throttle.500="submit">提交</button>` |
| `v-debounce`    | 防抖事件               | `<input v-debounce.input.300="search" />`       |
| `v-cus-loading` | 自定义 loading 状态    | 查看文档示例                                    |
| `v-cus-empty`   | 自定义 empty 状态      | 查看文档示例                                    |

## 类型支持

组件库导出了常用类型，尤其适合在表格配置中获得类型提示：

```ts
import type { TableColumnList, STableProps } from 'sybz-components'

const columns: TableColumnList = [
  {
    label: '名称',
    prop: 'name',
  },
]

const tableProps: STableProps = {
  data: [],
  columns,
}
```

## 本地开发

```sh
pnpm install
pnpm dev
```

常用命令：

| 命令                 | 说明                                       |
| -------------------- | ------------------------------------------ |
| `pnpm dev`           | 启动 VitePress 文档开发服务                |
| `pnpm build`         | 构建组件库                                 |
| `pnpm docsbuild`     | 构建文档站点                               |
| `pnpm lint`          | 执行 ESLint 并自动修复                     |
| `pnpm lint:check`    | 执行 ESLint 检查，不修改文件               |
| `pnpm typecheck`     | 检查组件库 TS 入口、类型和公共 API         |
| `pnpm typecheck:sfc` | 检查全部 Vue SFC，适合逐步治理存量类型问题 |
| `pnpm format`        | 执行 Prettier 格式化                       |

## 目录结构

```text
├─ packages
│  ├─ components      # 组件源码
│  ├─ directives      # 自定义指令
│  ├─ hooks           # 组件内部 hooks
│  ├─ styles          # 全局样式与主题
│  ├─ types           # 类型定义
│  └─ utils           # 工具函数包源码
├─ docs
│  ├─ components      # 组件文档与示例
│  ├─ public          # 文档静态资源
│  └─ shared          # 文档公共组件
└─ README.md
```

## 适用场景

`sybz-components` 更适合中后台、管理端、数据平台和业务系统。如果你的项目已经使用 Vue 3 + Element Plus，并且希望减少重复封装、统一交互和样式，那么它可以作为项目组件层的基础设施。
