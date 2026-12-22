# table组件

[https://element-plus.org/zh-CN/component/table.html](https://element-plus.org/zh-CN/component/table.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-table :columns="columns" :data="data" :loading="loading"></s-table>' />

无数据时默认使用 `s-empty`，图标、标题样式及默认配置与独立使用 `s-empty` 一致。可通过 `empty-text` 自定义标题，设置为空字符串可隐藏空状态；加载期间不显示空状态。

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-table :columns="columns" :data="data" :loading="loading"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`；`loading` 可选 `true / false`，默认值 `false`。
table/base
:::

### other

::: other
table/other
:::

### 主题（theme 默认值：default）

:::demo
table/theme
:::

### 后端返回表头与数据

:::demo 展示表头配置和表格数据均由后端返回，前端补充列样式、状态插槽和容器样式。基础写法：`<s-table :columns="columns" :data="data" :loading="loading" :show-page="false"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`；`loading` 可选 `true / false`，默认值 `false`；`show-page` 可选 `true / false`，默认值 `true`；列样式使用 `className` 和 `labelClassName`，默认值未设置。
table/backend
:::

### 单选

:::demo 展示单选交互。基础写法：`<s-table v-model="selectedRow" selection-type="single" :columns="columns" :data="data" :showPage="false" highlight-current-row />`。属性：`selection-type` 可选 `'' / single / multiple`，默认值 `''`。
table/click/basic
:::

:::demo 展示单选交互。基础写法：`<s-table v-model="selectedRow" selection-type="single" :columns="columns" :data="data" :showPage="false" row-key="id" highlight-current-row />`。属性：`selection-type` 可选 `'' / single / multiple`，默认值 `''`。
table/click/echo
:::

### 多选

:::demo selection-type 可选 `'' / single / multiple`，默认 `''`；multiple 可点击行选中或取消，按钮等交互优先，自定义点击区域可用 `@click.stop`。
table/select/basic
:::

:::demo 展示多选交互。基础写法：`<s-table v-model="selectedRows" selection-type="multiple" :columns="columns" :data="data" :showIndex="false" :showPage="false" row-key="id" />`。属性：`selection-type` 可选 `'' / single / multiple`，默认值 `''`。
table/select/echo
:::

:::demo 展示多选交互。基础写法：`<s-table v-model="selectedRows" selection-type="multiple" :columns="columns" :data="displayData" :total="fullData.length" :pageSize="pageSize" :pageSizes="[2, 10, 30, 50]" :pageNumber="currentPage" :showIndex="false" row-key="id" @page-change="handlePageChange" />`。属性：`selection-type` 可选 `'' / single / multiple`，默认值 `''`。
table/select/crossPage
:::

### 多级表头

:::demo 展示多级表头配置。基础写法：`<s-table :columns="columns" :data="data" :showIndex="false" :showPage="false"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/groupHeader
:::

### 隐藏按钮或列 isShow

:::demo 展示隐藏按钮或列 isShow配置。基础写法：`<s-table :columns="columns" :data="data" :showPage="false"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/isShow
:::

### 通常用法

:::demo 展示通常用法配置。基础写法：`<s-table :columns="columns" :total="total" :data="data" ref="tableRef"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`total` 类型 `number`，默认值按数据长度计算。
table/usually
:::

### 编辑

:::demo 展示编辑配置。基础写法：`<s-table :columns="columns" :data="form.data"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/edit
:::

### reConfirm再确认

:::demo 展示reConfirm再确认配置。基础写法：`<s-table :columns="columns" :data="data"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/reConfirm
:::

### 表格里嵌套表格

:::demo 展示表格场景。基础写法：`<s-table :columns="columns" :preserve-expanded-content="preserveExpanded" :data="data" ref="tableRef"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/wrap
:::

### render函数

:::demo 展示render生成html配置。基础写法：`<s-table :columns="columns" :data="data" ref="tableRef"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/render
:::

### 改变操作按钮的属性

:::demo 展示改变操作按钮的属性配置。基础写法：`<s-table :columns="columns" :data="data" ref="tableRef"></s-table>`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/operator
:::

### 对比

:::demo 展示对比配置。基础写法：`<s-table :columns="columns" :data="data" :show-page="false" />`。属性：`columns` 类型 `array`，默认值 `[]`；`data` 类型 `array`，默认值 `[]`。
table/compare
:::

### all

:::demo 展示all配置。基础写法：`<el-card shadow="never"></el-card>`。
table/all
:::

### 自定义空状态

:::demo 展示 `empty` 插槽。基础写法：`<s-table :columns="columns" :data="[]" :show-page="false"><template #empty>暂无符合条件的数据</template></s-table>`。插槽：`empty`，默认内容为 `s-empty`；`data` 类型 `array`，默认值 `[]`；`show-page` 可选 `true / false`，默认值 `true`。
table/empty
:::

### 紧凑表格（size 默认值：default）

:::demo 在窄侧栏展示题型统计。基础写法：`<s-table :columns="columns" :data="data" :show-index="false" :show-page="false" height="100%" size="small" />`，外层容器指定宽高并裁剪横向溢出。属性：`size` 可选 `mini / small / default / large`，默认值 `default`；`show-index`、`show-page` 可选 `true / false`，默认值均为 `true`；`height` 为透传的表格高度，默认值未设置。示例保留纵向滚动和固定表头，并隐藏滚动条及其预留区域。
table/compact
:::

### 属性

|        属性名         | 说明                                                                                        | 类型    | 默认值         |
| :-------------------: | ------------------------------------------------------------------------------------------- | ------- | -------------- |
|        `data`         | 表格数据源                                                                                  | array   | `[]`           |
|       `columns`       | 列配置                                                                                      | array   | `[]`           |
|      `disabled`       | 禁用分页和操作栏按钮                                                                        | boolean | `false`        |
|      `showPage`       | 是否显示分页                                                                                | boolean | `true`         |
|      `showIndex`      | 是否显示序号列                                                                              | boolean | `true`         |
| `showOverflowTooltip` | 所有列默认是否截断溢出内容并显示 tooltip；单列配置优先                                      | boolean | `true`         |
|      `sortable`       | 有 `prop` 的数据列默认开启排序；单列 `sortable` 配置优先                                    | boolean | `false`        |
|        `size`         | 表格和分页尺寸，支持 `mini` / `small` / `default` / `large`                                 | string  | `default`      |
|        `theme`        | 主题样式，支持 `default` / `chenghua` / `shijingshan` / `sybz`                              | string  | `default`      |
|     `background`      | 表格自身及表体背景色，支持 CSS 颜色值                                                       | string  | -              |
|       `simple`        | 是否使用简洁表格样式，去除单元格左右边框                                                    | boolean | `true`         |
|       `border`        | 是否显示表格及单元格边框；简洁或无边框时表头移入才显示列间分隔线                            | boolean | `true`         |
|      `pageSize`       | 每页条数，支持下拉及上下按钮快速切换                                                        | number  | `30`           |
|     `pageNumber`      | 当前页码                                                                                    | number  | `1`            |
|      `pageSizes`      | 每页条数候选值，上下按钮按此顺序循环切换                                                    | array   | `[10, 30, 50]` |
|        `total`        | 总条数，不传时默认取 `data.length`                                                          | number  | -              |
|   `columnEmptyText`   | 单元格空值占位文案                                                                          | string  | `-`            |
|       `loading`       | 表格加载状态                                                                                | boolean | `false`        |
|     `indexAttrs`      | 序号列透传给 `el-table-column` 的配置                                                       | object  | `{}`           |
|     `modelValue`      | 选中值；单选时为当前行，多选时为选中行数组                                                  | any     | -              |
|    `selectionType`    | 内置选中模式；`multiple` 可点击行切换选中，交互控件优先，并遵守 `selectionAttrs.selectable` | string  | `''`           |
|   `selectionAttrs`    | 内置单选列/多选列透传配置                                                                   | object  | `{}`           |
|     `asyncUpdate`     | 是否由外部异步控制分页状态                                                                  | boolean | `false`        |
|      `pageAttrs`      | 分页组件透传配置                                                                            | object  | `{}`           |

### pageAttrs 内部属性

`pageAttrs` 会透传给内部 `el-pagination`。`s-table` 默认会先设置 `current-page`、`page-size`、`page-sizes`、`layout`、`total`、`size` 等分页属性，再合并 `pageAttrs`；所以 `pageAttrs` 中同名属性会覆盖默认值。移动端默认使用 `prev, pager, next` 布局且页码按钮数量为 `5`。分页事件仍统一由 `s-table` 处理并触发 `page-change`。

|        字段名        | 说明                                                                                                       | 类型               | 默认值                                |
| :------------------: | ---------------------------------------------------------------------------------------------------------- | ------------------ | ------------------------------------- |
|      `pageSize`      | 每页条数；覆盖内部根据 `pageSize` prop 维护的值                                                            | number             | `pageSize` prop，默认 `30`            |
|  `defaultPageSize`   | 非受控模式下的默认每页条数                                                                                 | number             | -                                     |
|       `total`        | 总条数；覆盖内部根据 `total` / `data.length` 计算的值                                                      | number             | `total ?? data.length`                |
|     `pageCount`      | 总页数；设置后 `el-pagination` 可不依赖 `total`                                                            | number             | -                                     |
|     `pagerCount`     | 页码按钮数量，需要大于 `4` 小于 `22` 的奇数；移动端默认 `5`                                                | number             | `7`                                   |
|    `currentPage`     | 当前页码；覆盖内部根据 `pageNumber` prop 维护的值                                                          | number             | `pageNumber` prop，默认 `1`           |
| `defaultCurrentPage` | 非受控模式下的默认当前页码                                                                                 | number             | -                                     |
|       `layout`       | 分页布局，可包含 `prev`、`pager`、`next`、`jumper`、`sizes`、`total`、`->`；移动端默认 `prev, pager, next` | string             | `prev, pager, next, jumper, sizes`    |
|     `pageSizes`      | 每页条数选项；覆盖 `pageSizes` prop                                                                        | number[]           | `pageSizes` prop，默认 `[10, 30, 50]` |
|    `popperClass`     | 每页条数下拉框的 class                                                                                     | string             | `''`                                  |
|    `popperStyle`     | 每页条数下拉框样式                                                                                         | string / object    | -                                     |
|      `prevText`      | 替代上一页图标的文字                                                                                       | string             | `''`                                  |
|      `prevIcon`      | 上一页图标                                                                                                 | string / Component | Element Plus 默认图标                 |
|      `nextText`      | 替代下一页图标的文字                                                                                       | string             | `''`                                  |
|      `nextIcon`      | 下一页图标                                                                                                 | string / Component | Element Plus 默认图标                 |
|     `teleported`     | 下拉框是否挂载到 body                                                                                      | boolean            | `true`                                |
|       `small`        | 是否使用小尺寸，Element Plus 已推荐改用 `size`                                                             | boolean            | `false`                               |
|        `size`        | 分页尺寸，支持 `small` / `default` / `large`                                                               | string             | 跟随 `size` prop，默认 `default`      |
|     `background`     | 是否为分页按钮添加背景色                                                                                   | boolean            | `true`                                |
|      `disabled`      | 是否禁用分页                                                                                               | boolean            | `false`                               |
|  `hideOnSinglePage`  | 只有一页时是否隐藏分页                                                                                     | boolean            | `false`                               |
|    `appendSizeTo`    | 每页条数下拉框挂载目标                                                                                     | string             | -                                     |

### 事件

|       事件名        | 说明                      | 回调参数                        |
| :-----------------: | ------------------------- | ------------------------------- |
|    `page-change`    | 页码或每页条数变化时触发  | `({ pageNumber, pageSize })`    |
| `update:modelValue` | 内置单选/多选值变化时触发 | `(selectedRow \| selectedRows)` |

### columns 内部属性

`columns` 每一项都会生成一个 `el-table-column`。`s-table` 会额外处理 `useSlot`、`render`、`filter`、`handler`、`isShow`、`columnEmptyText`、`btns`、`maxBtns` 等字段；其它 `el-table-column` 属性会继续透传。

TypeScript 项目中建议从 `sybz-components/types/table` 引入列配置类型，并给 `computed` 或列数组显式标注行数据类型，这样 `filter: ({ row }) => ...`、`render: ({ row }) => ...` 里的 `row` 才能被推导：

```ts
import type { TableColumnList } from 'sybz-components/types/table'

type TemplateRow = {
  rank: number
  templateName: string
}

const templateTableColumns = computed<TableColumnList<TemplateRow>>(() => [
  { prop: 'rank', label: '序号', width: 64, align: 'center', useSlot: 'rank' },
  { prop: 'templateName', label: '热门文案模版', minWidth: 420, filter: ({ row }) => getTemplateName(row) },
])
```

|        字段名         | 说明                                                                                    | 类型                         | 默认值                              |
| :-------------------: | --------------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------- |
|        `label`        | 列标题                                                                                  | string / number              | -                                   |
|        `prop`         | 对应字段名，也是 `useSlot: true` 时的默认插槽名                                         | string                       | -                                   |
|      `property`       | `prop` 的别名，透传给 `el-table-column`                                                 | string                       | -                                   |
|        `type`         | 特殊列类型，支持 `selection` / `index` / `expand` 等 Element Plus 类型                  | string                       | -                                   |
|      `className`      | 当前列单元格 class                                                                      | string                       | -                                   |
|   `labelClassName`    | 当前列表头 class                                                                        | string                       | -                                   |
|        `width`        | 列宽                                                                                    | string / number              | -                                   |
|          `w`          | `width` 的简写；同时设置时 `width` 优先                                                 | string / number              | -                                   |
|      `minWidth`       | 最小列宽；未设置 `width` 时，`s-table` 会根据标题自动补一个最小宽度                     | string / number              | -                                   |
|        `fixed`        | 固定列，`true` 表示固定在左侧，也可传 `left` / `right`                                  | string / boolean             | -                                   |
|        `align`        | 单元格对齐方式，支持 `left` / `center` / `right`                                        | string                       | -                                   |
|     `headerAlign`     | 表头对齐方式，未设置时跟随 `align`                                                      | string                       | -                                   |
|      `sortable`       | 单列排序设置优先于表格的 `sortable`；设为 `false` 可关闭当前列排序，远程排序传 `custom` | boolean / string             | 继承表格设置                        |
|     `sortMethod`      | 自定义排序方法，`sortable` 为 `true` 时生效                                             | function                     | -                                   |
|       `sortBy`        | 指定排序字段或排序取值函数                                                              | string / string[] / function | -                                   |
|     `sortOrders`      | 点击表头时排序顺序                                                                      | array                        | `['ascending', 'descending', null]` |
|      `resizable`      | 是否可拖拽调整列宽，设置 `border="false"` 时也生效                                      | boolean                      | `true`                              |
|      `columnKey`      | 列 key，使用筛选事件时用于标识列                                                        | string                       | -                                   |
|    `renderHeader`     | Element Plus 表头渲染函数                                                               | function                     | -                                   |
| `showOverflowTooltip` | 内容溢出时是否截断并显示 tooltip                                                        | boolean / object             | 跟随表格级属性，默认 `true`         |
|  `tooltipFormatter`   | 溢出 tooltip 内容格式化函数                                                             | function                     | -                                   |
|      `formatter`      | Element Plus 单元格格式化函数                                                           | function                     | -                                   |
|     `selectable`      | `type="selection"` 时判断某行是否可选                                                   | function                     | -                                   |
|  `reserveSelection`   | `type="selection"` 时是否保留选中状态，需要配合 `row-key`                               | boolean                      | `false`                             |
|    `filterMethod`     | Element Plus 筛选方法                                                                   | function                     | -                                   |
|    `filteredValue`    | 已选中的筛选值                                                                          | array                        | -                                   |
|       `filters`       | 筛选选项，每项通常包含 `text` 和 `value`                                                | array                        | -                                   |
|   `filterPlacement`   | 筛选下拉框位置                                                                          | string                       | -                                   |
|   `filterMultiple`    | 筛选是否支持多选                                                                        | boolean                      | `true`                              |
|   `filterClassName`   | 筛选下拉框 class                                                                        | string                       | -                                   |
|        `index`        | `type="index"` 时自定义序号                                                             | number / function            | -                                   |
|       `useSlot`       | 使用插槽渲染；传 `true` 时插槽名为 `prop`，传字符串时插槽名为该字符串                   | boolean / string             | `false`                             |
|       `render`        | `s-table` 自定义渲染函数，接收对象参数                                                  | function                     | -                                   |
|       `filter`        | `s-table` 自定义文本处理，支持方法名字符串或对象参数函数                                | string / function            | -                                   |
|       `handler`       | 单元格点击事件；存在时单元格内容会带点击样式                                            | function                     | -                                   |
|       `isShow`        | 控制列是否显示，支持布尔值或函数                                                        | boolean / function           | `true`                              |
|   `columnEmptyText`   | 当前列的空值占位文案，会覆盖全局 `columnEmptyText`                                      | string                       | -                                   |
|        `btns`         | 操作栏按钮配置，存在且不为空时该列作为操作列渲染                                        | array                        | `[]`                                |
|       `maxBtns`       | 操作栏最多显示的总数量，包含“更多”入口                                                  | number / string              | `4`                                 |

### columns.btns 内部属性

`btns` 用于配置操作栏按钮。按钮数量超过 `maxBtns` 时，会展示 `maxBtns - 1` 个按钮，其余按钮放入“更多”下拉中。

|           字段名           | 说明                                                                  | 类型                       | 默认值        |
| :------------------------: | --------------------------------------------------------------------- | -------------------------- | ------------- |
|           `prop`           | 操作按钮关联字段，回调参数中的 `value` 会读取 `row[prop]`             | string                     | -             |
|         `content`          | 按钮文案，支持函数                                                    | string / number / function | -             |
|          `title`           | `reConfirm` 开启时的确认提示文案，支持函数                            | string / number / function | `确定删除吗?` |
| `dangerouslyUseHTMLString` | 是否把确认提示里的字符串按 HTML 渲染，可用于解析 `<mark>` 高亮文本    | boolean                    | `true`        |
|         `handler`          | 点击按钮或确认后执行的方法                                            | function                   | -             |
|          `isShow`          | 控制按钮是否显示，支持布尔值或函数                                    | boolean / function         | `true`        |
|         `disabled`         | 控制按钮是否禁用，支持布尔值或函数                                    | boolean / function         | `false`       |
|        `reConfirm`         | 是否点击后先弹出二次确认，支持布尔值或函数                            | boolean / function         | `false`       |
|          `render`          | 自定义按钮渲染函数，接收对象参数                                      | function                   | -             |
|         `useSlot`          | 使用插槽渲染；传 `true` 时插槽名为 `prop`，传字符串时插槽名为该字符串 | boolean / string           | `false`       |
|           `comp`           | 自定义按钮组件，传组件名或组件对象                                    | string / Component         | -             |
|          `attrs`           | 使用 `comp` 时透传给自定义组件的属性                                  | object                     | -             |
|          `width`           | 操作栏宽度计算时使用的按钮宽度                                        | number / string            | -             |
|          其它字段          | 未在上表列出的字段会继续透传给内部 `el-button`                        | any                        | -             |

### render 参数

`render` 统一接收一个对象参数：

```ts
render({ row, scope, value, column, action, index })
```

|  参数名  | 说明                                                               |
| :------: | ------------------------------------------------------------------ |
|  `row`   | 当前行数据                                                         |
| `scope`  | `el-table-column` 默认插槽作用域                                   |
| `value`  | 当前列 `prop` 对应的值；操作按钮未配置 `prop` 时可能为 `undefined` |
| `column` | 当前列配置对象                                                     |
| `action` | 当前操作按钮配置对象，仅操作栏下存在                               |
| `index`  | 当前行索引，对应 `scope.$index`                                    |

### 回调参数

`filter` 支持字符串或函数。传字符串时，会优先读取当前组件实例上的同名方法并用当前单元格 `value` 调用；没有同名方法时读取当前行的同名字段。传函数时只接收一个对象参数，和 `disabled` 用法保持一致。

`filter`、`handler`、`isShow`、`disabled`、`reConfirm`，以及按钮的 `content` / `title` 函数，推荐统一使用对象参数：

```ts
const callback = ({ row, scope, value, column, action, index, event }) => {}
```

- `value` 是当前列或当前按钮 `prop` 对应的值。
- `event` 仅点击相关回调下存在。
- `filter` 不再使用旧的位置参数写法；函数形式固定为一个对象参数，和 `render` 保持一致。
