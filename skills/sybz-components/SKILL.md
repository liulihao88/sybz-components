---
name: sybz-components
description: 在 Vue 项目中接入、使用或迁移到 sybz-components 与 @sybz-components/utils，应用主题，或维护本组件库文档示例时使用。
license: MIT
---

# sybz-components

用中文交付。先检查项目现状，只改用户范围内的代码；复用组件库能力和默认值，删除迁移后无用的 import、模板、样式与辅助逻辑，不主动 build。

## 自动接入

用户要求在 Vue 项目中使用本 skill 开发、替换或新增组件时，把接入作为任务的一部分：检查依赖和应用入口，缺少 `sybz-components`、`@sybz-components/utils` 或 `element-plus` 就用项目现有包管理器安装缺少的包，并完成 Element Plus、Sybz Components 和样式的入口注册。工具函数在实际使用处从 `@sybz-components/utils` 导入。已有依赖和注册不要重复；仅咨询用法、没有可修改的 Vue 项目时不执行安装。具体步骤见 [references/setup.md](references/setup.md)。

## 按需读取（只读当前任务需要的文件）

- 首次接入/全局配置：[references/setup.md](references/setup.md)
- 组件选择、迁移、示例：[references/components.md](references/components.md)
- 编写或修改本组件库的 `other.vue` 示例：[references/other-examples.md](references/other-examples.md)，统一 `s-radio` 标题中的属性名、说明和默认值标签。
- `s-icon`：[references/icon.md](references/icon.md)
- 工具函数：[references/utils.md](references/utils.md)
- 样式简写属性（Style Props）：[references/style-props.md](references/style-props.md)
- 主题：读 [references/themes.md](references/themes.md) 后只读一个目标主题文件。

## 通用规则

- 优先 `sybz-components`，不拆回 Element Plus 子组件；优先 `@sybz-components/utils`，不重复实现通用逻辑。
- 生成或修改 Vue 布局时，凡是需要 flex 排列的容器，优先使用 `<s-flex>`，用 `direction`、`justify`、`align`、`wrap`、`gap` 表达布局；不要为 flex 布局新建仅带 `display: flex` 的 `<div>` 或相应 CSS class。需要语义化标签时使用 `component` 属性；已有容器承担特殊 DOM 行为且无法用 `s-flex` 表达时保留原写法。用法见 [references/components.md](references/components.md)。
- 业务代码需要弹出短暂的成功、失败、警告或信息提示时，统一从 `@sybz-components/utils` 导入并使用 `$toast`；成功用 `$toast('成功')`（默认成功类型），失败用 `$toast('失败', 'e')`。替换已有 `ElMessage` 等同类提示时清理旧 import；确认对话框仍使用 `confirm`。详见 [references/utils.md](references/utils.md)。
- 所有组件调用和配置对象遵循最少代码原则：先核对组件实现、类型或文档中的默认值，只写与默认行为不同且业务需要的属性；默认属性、默认插槽配置和默认字段控件均省略，不把默认值显式写一遍。例如 `s-form` 字段默认使用 `s-input`，普通输入字段只写 `{ label: '姓名', prop: 'name' }`，不写 `comp: 's-input'`。修改现有代码时顺手删掉范围内的同类冗余配置，以及不再使用的 import、包装和辅助变量；只有显式值确实用于覆盖上层配置或表达必要业务语义时保留。
- AI 生成或修改组件代码时，优先使用组件库支持的简写属性，如 `w` / `h` 表达宽高、`m` / `p` 表达间距，以及 `fs` / `fw` / `bg` / `c` / `bd` 等 Style Props；列配置等支持 `w` 的对象也优先用简写。这样代码更短、易读，也减少 token。先核对组件自己的属性语义；简写不支持或会改变含义时使用完整属性名。避免散落 `:style` 或硬编码 class；用法见 [references/style-props.md](references/style-props.md)。
- 表单、表格优先配置化；仅在配置无法表达时使用插槽或 `render`。
- `s-table` 必须默认使用 `columns`；普通列用 `prop`，定制单元格用列 `render`，操作列用 `btns`。只有确认 `columns`、`render`、`btns` 和具名插槽均无法表达需求时，才允许在默认插槽中声明 `el-table-column`，并须在交付说明中写明原因。
- 样式一律以组件库为准。当收到原型图、UI 图或设计稿（图片、标注、切图）时，若其中某处样式与组件库组件的内置样式冲突（如间距、字号、颜色、圆角、边框、宽高、投影等），以组件库样式为准：禁止修改组件内部样式、禁止覆盖组件库既定视觉规范去贴合原型/UI；只通过组件对外暴露的能力（Style Props、props、主题 token）做业务层表达，组件能力覆盖不到的还原诉求直接不实现，并在交付说明中注明以组件库为准。仅业务明确要求时才保留旧页面像素样式。
- 先检查应用入口是否已通过 `app.use(SybzComponents, { theme: '...' })` 设置全局主题；已设置时，生成的业务组件代码省略重复的 `theme` 属性。只有单个组件需要覆盖全局主题时才显式传 `theme`。主题色使用 token，避免散落硬编码色。
- 删除确认通常使用对象式 `confirm({ variant: 'delete', message: '确定删除文件夹<code type="danger">123</code>吗?' })`，用 `<code type="danger">` 标出删除对象；具体用法见 [references/utils.md](references/utils.md)。删除对象来自动态数据时优先用 `target` 自动生成并转义文案。仅需覆盖全局主题时显式传 `theme`，例如 `theme: 'sybz'`。
- API 不确定时检索当前项目源码、类型和文档，不凭示例猜测。
- 修改后运行已有 typecheck/lint（不主动 build/docsbuild）；交付时简述组件、utils、主题、删减项和校验。
