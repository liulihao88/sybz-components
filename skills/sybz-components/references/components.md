# 组件选择与迁移

保留业务语义，删除只服务旧写法的 class、插槽、计算属性和 import。API 细节优先检索组件源码、类型与 `docs/components/<name>/home.md`。

维护组件库的 `other.vue` 时，按 [other-examples.md](other-examples.md) 为 `s-radio` 标题依次标记属性名、info 说明和默认值。

## 映射

| 原写法                                                | 使用                                                         |
| ----------------------------------------------------- | ------------------------------------------------------------ |
| `button/el-button`                                    | `s-button`                                                   |
| `input/el-input`、`el-input-number`                   | `s-input`、`s-input-number`                                  |
| `el-select` + `el-option`                             | `s-select :options`                                          |
| checkbox/radio/switch/date-picker                     | `s-checkbox`/`s-radio`/`s-switch`/`s-date-picker`            |
| table + column + pagination                           | `s-table :columns`                                           |
| descriptions + item                                   | `s-descriptions :options`                                    |
| dialog/drawer                                         | `s-dialog`                                                   |
| empty/image/icon/tooltip/popconfirm/progress/tabs/tag | 对应 `s-*`                                                   |
| 标题/卡片/布局                                        | `s-title`、`s-comp-title`、`s-card`、`s-flex`、`s-row`       |
| 局部默认配置                                          | `s-config-provider`（Element Plus 配置与 sybz 子组件默认值） |
| form                                                  | `s-form :field-list`                                         |

星标组件见仓库 `skills/star-skill.md`。主题场景先检查全局配置：已有全局主题时，组件省略 `theme`；仅单组件覆盖全局主题，或无全局主题而需要指定主题时传 `theme="chenghua|shijingshan"`。

布局容器需要 flex 时直接使用 `s-flex`，横向排列可写 `<s-flex gap="12" align="center">...</s-flex>`，纵向排列可写 `<s-flex direction="column" gap="small">...</s-flex>`；需要 `section` 等语义标签时传 `component="section"`。`direction` 默认为 `row`，`gap` 默认为 `0px`，不需要显式重复。不要生成 `<div class="flex">` 加 `display: flex` 的同类写法。完整属性见 `docs/components/flex/home.md`。

多行布局可用 `align-content`，行内布局可加 `inline`。间距统一用 `gap`：单值同时控制水平和垂直间距，`:gap="[12, 8]"` 分别设置水平 12px、垂直 8px。单个子项需要覆盖对齐或视觉顺序时，在子组件上用通用 Style Props `align-self`、`:order`；这些属性不属于父容器。

## 最小用法

```vue
<s-button type="primary" icon="plus">新增</s-button>
<s-input v-model="name" w="300" />
<s-input-number v-model="count" :min="0" :max="10" />
<s-select v-model="status" :options="statusOptions" />
<s-checkbox v-model="checked" :options="options" />
<s-radio v-model="value" :options="options" variant="button" />
<s-switch v-model="enabled" active-text="启用" inactive-text="停用" />
<s-date-picker v-model="date" />
<s-descriptions :options="infoOptions" />
<s-empty title="暂无数据" />
<s-image src="tenant/a.png" w="240" height="150" fit="cover" />
<s-tooltip w="120" content="完整提示" />
<s-title title="企业经营数据" />
<s-card title="基础信息"><s-descriptions :options="infoOptions" /></s-card>
<s-flex gap align="center"><s-button>取消</s-button><s-button type="primary">保存</s-button></s-flex>
<s-row :col="6" :gutter="16"><div v-for="item in 4" :key="item" /></s-row>
<s-tabs v-model="tab" :options="tabs" />
```

- `s-title` 的 `sub-title` 固定显示在主标题下方；标题同行的简短说明用 `append="..."`，复杂内容用 `#append` 插槽，字号和其他属性可用 `appendAttrs` 调整；最右侧操作区用 `extra` 或 `#extra`。
- `s-card` 的默认头部沿用 `s-title`：`append="..."` 显示在标题右侧；`extra` 仍在最右侧。

- `s-select` 自定义字段：`<s-select v-model="ids" multiple value="id" label="name" :options="users" />`。
- `s-select` 基础类型选项直接传数组：`<s-select v-model="city" simple :options="['北京', '上海']" />`；多选用 `<s-select v-model="cities" simple multiple :options="['北京', '上海']" />`，`cities` 初始值为数组。裸写 `simple` 等价于 `type="simple"`；不要为了选择字符串或数字数组先用 `map` 转成 `{ label, value }`。
- `s-image`：public 路径配置 `image.basePath`；assets 路径配置 `createImageResolver(import.meta.glob(...))` 的 `image.resolver`。
- `s-item` 默认有边框；无边框传 `:border="false"`；`border` 接受 CSS 边框，`background` 接受纯色/渐变。
- `s-card` 无背景传 `transparent`。复杂表单才传 `column`、`align`、`formItemAttrs`。
- `s-table` 通常只需 `data/columns/total/@page-change`，不要重复 `showPage`、`pageSize`、`width="100%"`。
- `s-table` 的 `border` 默认 `true`、`simple` 默认 `true`；`simple: true` 或 `border: false` 时，表头列间线平时融入背景，鼠标移入对应表头项才显示 1px 分隔线，仍支持拖拽列宽。需要完整单元格边框时设置 `:simple="false"`。
- 配置 `s-table` 的 `columns` 时，尺寸固定的列用`w`；需要随表格宽度伸缩的列不设固定宽度。仅在内容确实需要下限时设置适度的 `minWidth`，避免给每列都设较大的 `minWidth`，使窄页面产生不必要的横向滚动。固定列宽之和超过容器宽度时同样会溢出，生成或调整列配置时要核对窄屏空间。

### s-table 硬性约束

- `s-table` 默认必须使用 `columns`，不得只把它当作 `el-table` 外壳，再通过默认插槽堆叠 `el-table-column`。
- 普通字段使用 `prop`；格式化或自定义单元格使用列 `render`；操作列使用 `btns`、`handler`、`attrs` 和 `reConfirm`。
- 只有 `columns`、`render`、`btns` 和具名插槽均无法实现需求时，才允许在默认插槽中声明 `el-table-column`。采用例外写法时，必须在交付说明中记录缺失的组件能力和使用插槽的原因。
- 修改或评审已有页面时，发现 `s-table` 内直接声明 `el-table-column`，必须优先迁移为 `columns`；只有代码已记录上述例外原因时才可保留。

## 语义确认

```vue
<s-dialog v-model="visible" title="详情" mode="drawer">内容</s-dialog>
<s-dialog v-model="visible" variant="delete" target="该数据" />
<s-popconfirm variant="delete" target="该数据" @confirm="remove"><s-button type="danger">删除</s-button></s-popconfirm>
```

- `s-dialog` 抽屉用 `mode="drawer"`，不用旧 `type="drawer"`。
- `s-dialog` 内容区样式用 `bodyStyle`；取消默认内边距传 `:body-style="{ padding: 0 }"`，弹窗和抽屉都适用。
- `variant`: `default|delete|warning`（默认 `default`）；`target` 生成标准删除正文。三种确认组件语义应一致。
- 显式标题、正文、按钮文案/类型/attrs 覆盖语义默认值；默认插槽优先于自动正文。

## 配置化示例

```ts
const fieldList = [
  { label: '账号', prop: 'account' },
  {
    label: '爱好',
    prop: 'hobby',
    comp: 's-select',
    rules: [validate('请选择爱好')],
    attrs: { multiple: true, options },
  },
]
const columns = [
  { label: '名称', prop: 'name' },
  {
    label: '操作',
    btns: [
      {
        content: '删除',
        type: 'danger',
        comp: 's-icon',
        attrs: { icon: 'delete', content: '删除' },
        reConfirm: true,
        handler: remove,
      },
    ],
  },
]
```
