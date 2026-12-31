# select下拉框组件

[https://element-plus.org/zh-CN/component/select.html](https://element-plus.org/zh-CN/component/select.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-select v-model="selectVal" :options="options" title="哈哈"></s-select>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-select v-model="selectVal" :options="options" title="哈哈"></s-select>`。属性：`options` 类型 `array`，默认值 `[]`；`title` 类型 `string`，默认值 `''`。
select/base
:::

### other

:::demo 展示常用属性。基础写法：`trigger="hover"` 鼠标移入展开、移出收起；`trigger="focus"` 聚焦时展开。属性：`trigger` 可选 `click / hover / focus`，默认值 `click`。
select/other
:::

### 主题（theme 默认值：default）

:::demo
select/theme
:::

### 通常用法

:::demo 展示通常用法配置。基础写法：`<s-select v-model="selectVal" :options="options" label="name" value="id" title="value和label分别设置"></s-select>`。属性：`options` 类型 `array`，默认值 `[]`；`label` 类型 `string / number`，默认值按组件配置。
select/usually
:::

### 高度（height，默认值：''）

使用 `height="40"` 设置像素高度，或在有明确高度的父容器中使用 `height="100%"` 填满父容器。支持数字、px、rem、百分比等 CSS 长度；父容器高度为 auto 时，百分比不能自动撑满。

:::demo 展示高度配置。基础写法：`<s-select v-model="value" title="服务名称" width="200" height="40" :options="options" />`。属性：`height` 类型 `string / number`，默认值 `''`。
select/height
:::

### 尺寸

:::demo 展示尺寸配置。基础写法：`<s-select v-model="selectValue" :options="options" multiple :size="size" :showQuick="true" :title="title" />`。属性：`size` 可选 `'' / small / default / large`，默认值 `''`。
select/size
:::

### 多选--隐藏多余标签的多选

:::demo 展示多选交互。基础写法：`<s-select title="你好" v-model="optionsId" multiple label="name" value="id" showPrefix @changeSelect="changeSelect" @change="change" :options="stepList"></s-select>`。属性：`multiple` 可选 `true / false`，默认值 `false`；`showAll` 可选 `true / false`，默认值 `true`。点击全选栏中除反选按钮外的任意位置可切换全选状态。
select/multiple
:::

### 调用change方法

:::demo 展示调用change方法配置。基础写法：`<s-select ref="simpleSelectRef" v-model="selectVal" :options="options" @change="selectChange"></s-select>`。
select/change
:::

### 遍历调用change方法

:::demo 展示遍历调用change方法配置。基础写法：`<s-select v-model="v.cc" :options="options" :ref="(el) => getSelectRef(el, i)"></s-select>`。属性：`options` 类型 `array`，默认值 `[]`。
select/multyChange
:::

### 集成绝大部分属性和方法

:::demo 展示集成绝大部分属性和方法配置。基础写法：`<s-select title="大部分常用属性" v-model="selectVal" :options="options" label="name" value="id" :customDisabled="customDisabled" :customLabel="({ option }) => option.name + '(' + option.id + ')'"></s-select>`。属性：`customDisabled` 类型 `({ option, index, value }) => boolean`，默认值 `undefined`；`title` 类型 `string`，默认值 `''`；`options` 类型 `array`，默认值 `[]`。
select/all
:::

### customLabel自定义显示label

:::demo 展示自定义配置。基础写法：`<s-select v-model="selectVal" :options="options" :customLabel="customLabel"></s-select>`。属性：`options` 类型 `array`，默认值 `[]`；`customLabel` 类型 `({ option, index, value }) => any`，默认值 `undefined`。
select/customLabel
:::

### 解析html

:::demo 展示解析html配置。基础写法：`<s-select v-model="selectValue" :options="options"></s-select>`。属性：`options` 类型 `array`，默认值 `[]`。
select/html
:::

### 插槽

:::demo 展示插槽内容定制。基础写法：`<s-select v-model="selectValue" :options="options" width="100%"></s-select>`。插槽：按示例中的插槽名定制内容。
select/slot
:::

### disabled, 设置选项不允许选择

:::demo 展示禁用状态。基础写法：`<s-select v-model="selectValue1" :options="options" :customDisabled="customDisabled" title="单选正常" />`。属性：`customDisabled` 类型 `({ option, index, value }) => boolean`，默认值 `undefined`。
select/disabled
:::

### table单选

:::demo 展示表格单选。基础写法：`<s-select v-model="selectName" title="单选的" width="100%" ref="selectRef" value-key="value" @clear="handleCurrentChange(null)"></s-select>`。属性：`width` 类型 `string / number`，默认值 `''`。
select/simpleTableSelect
:::

### table多选

:::demo 展示表格多选。基础写法：`<s-select v-model="selectName" title="多选的" width="100%" ref="selectRef" multiple @change="change" :collapse-tags="true" :collapse-tags-tooltip="true" @clear="clear"></s-select>`。属性：`multiple` 可选 `true / false`，默认值 `false`。
select/multipleTableSelect
:::

### 直接传入选项

未传 `options` 时，可以在默认插槽中直接传入 `el-option`。这种写法支持 `v-model`、多选、快速切换以及 `el-select` 的原生属性和事件，快速切换会自动跳过禁用选项；全选、反选和包含完整选项上下文的 `changeSelect` 依赖 `options` 数据，使用这些功能时仍应采用 `options` 写法。

:::demo 展示直接传入 `el-option`。基础写法：`<s-select v-model="value"><el-option label="全部类型" value="all" /></s-select>`。属性：`options` 类型 `array`，默认值 `[]`；默认插槽在未传 `options` 时作为原生选项容器。
select/inlineOptions
:::

### 快速切换按钮（showQuick 默认值：true，移动端默认 false）

`showQuick` 可选 `true / false`，默认 `true`，移动端未指定时默认 `false`，空选项时也显示上下按钮。未选中值时，向上按钮从最后一个可选项开始，向下按钮从第一个开始；循环切换并跳过禁用项。

:::demo 按钮显示与选项数量无关；没有可切换选项时，点击按钮不会改变当前值。
select/quick
:::

### 空选项占位文案（emptyPlaceholder 默认值：暂无数据）

基础写法：`<s-select :options="[]" empty-placeholder="暂无可选服务" />`。`emptyPlaceholder` 支持任意字符串（包括空字符串），默认值为 `暂无数据`。

:::demo 没有选项时优先显示 emptyPlaceholder（包括禁用态）；有 options 或插槽 el-option 时恢复原有 placeholder / disPlaceholder 逻辑。占位文案仅在没有选中值时显示，不会替换已选中的文本。
select/emptyPlaceholder
:::

### 上边框标题 `top-title`（默认值：空字符串）

使用 `top-title` 将标题嵌入选择框上边框，禁用时也会保留文字缺口；原有 `title` 仍显示在左侧前缀。基础写法：`<s-select v-model="value" :options="options" top-title="显示" :show-quick="false" width="300" />`。

:::demo 属性：`top-title` 类型 `string`，默认值 `''`；`options` 类型 `array`，默认值 `[]`；`show-quick` 可选 `true / false`，默认值 `true`；`width` 类型 `string / number`，默认值 `''`。
select/top-title
:::

### 属性

全局 `select` 配置中的 Element Plus 属性会自动透传给内部选择器，局部同名属性优先。`modelValue`、`options`、`multiple`、`size`、`placeholder`、`popperClass` 和 `loading` 仍由 `s-select` 自行处理；自定义 `valueOnClear` 时，应将该值加入 `emptyValues`。基础写法：`<s-select :loading="true" :options="options" />`，选择框显示旋转图标，展开时下拉层显示加载提示，右侧快速选择按钮置灰且不可点击。`loading` 只接受布尔值，可裸写 `loading`，不要写 `loading="true"`。

|           属性名           | 说明                                                                                                                             | 类型                                 | 默认值                  |
| :------------------------: | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------- |
|        `inputWidth`        | 输入区宽度，不包含标题、说明和快捷选项；width 仍控制整体                                                                         | string / number                      | 自适应                  |
|        `modelValue`        | 当前值                                                                                                                           | array / string / number              | -                       |
|      `value-on-clear`      | 清空时写入的值；支持全局 `select.valueOnClear`，局部配置优先                                                                     | string / number / boolean / Function | `undefined`             |
|       `empty-values`       | 视为空值的取值列表；支持全局 `select.emptyValues`，自定义清空值应包含在内                                                        | array                                | `['', undefined, null]` |
|          `value`           | 选项值字段名                                                                                                                     | string                               | `value`                 |
|          `label`           | 选项显示字段名，支持字符串或多字段数组                                                                                           | string / array                       | `label`                 |
|         `options`          | 选项数据                                                                                                                         | array                                | `[]`                    |
|           `type`           | 数据类型，传 `simple` 时按基础类型数组处理                                                                                       | string                               | `''`                    |
|          `simple`          | 基础类型选项简写，裸写等价于 `type="simple"`，可与 `multiple` 同时使用                                                           | boolean                              | `false`                 |
|         `multiple`         | 是否多选                                                                                                                         | boolean                              | `false`                 |
|         `loading`          | 在选择框显示加载图标，下拉层显示加载提示，并禁用右侧快速选择按钮                                                                 | boolean                              | `false`                 |
|         `showAll`          | 多选时是否显示全选/反选                                                                                                          | boolean                              | `true`                  |
|        `showPrefix`        | 是否显示前缀数量信息                                                                                                             | boolean                              | `false`                 |
|        `showQuick`         | 是否显示上下快速切换按钮，仅由 showQuick 控制，空选项时仍显示；移动端默认 false                                                  | boolean                              | `true`                  |
|     `emitChangeOnSame`     | 再次选择当前值时是否触发 `change` / `changeSelect`                                                                               | boolean                              | `false`                 |
|           `size`           | 选择器尺寸，支持 `small` / `default` / `large`                                                                                   | string                               | `''`                    |
|          `title`           | 左侧标题文案                                                                                                                     | string                               | `''`                    |
|         `topTitle`         | 嵌在选择框上边框的标题，模板中写作 `top-title`                                                                                   | string                               | `''`                    |
|      `compTitleStyle`      | 左侧标题组件样式；默认内边距为 `0 8px`                                                                                           | object                               | `{}`                    |
|         `connect`          | 多字段 label 拼接符                                                                                                              | string                               | `/`                     |
|       `customLabel`        | 自定义 label，参数为 `{ option, index, value }`                                                                                  | function                             | -                       |
|          `width`           | 组件宽度；默认 316px，移动端未指定时默认 100%                                                                                    | string / number                      | `''`                    |
|          `height`          | 组件高度，支持数字、px、百分比等；百分比需要父容器具有可计算的高度                                                               | string / number                      | `''`                    |
|     `emptyPlaceholder`     | 没有选项时的占位文案，优先于 placeholder 和 disPlaceholder                                                                       | string                               | `暂无数据`              |
|      `disPlaceholder`      | 禁用态占位文案                                                                                                                   | string                               | `''`                    |
|      `customDisabled`      | 自定义禁用，参数为 `{ option, index, value }`                                                                                    | `(context) => boolean`               | -                       |
|           `url`            | 远程请求地址或方法                                                                                                               | string / function                    | `''`                    |
|        `urlParams`         | 远程请求参数                                                                                                                     | object                               | `{}`                    |
|    `optionsExpression`     | 远程结果取值表达式                                                                                                               | string                               | `''`                    |
|        `emptyColor`        | 选项为空时是否高亮边框                                                                                                           | boolean                              | `false`                 |
|       `showTooltip`        | 选中项文本溢出时是否显示 tooltip                                                                                                 | boolean                              | `true`                  |
|       `quickOptions`       | 快速填充的候选值，支持基础值或 `{ label, value, disabled, icon, iconAttrs }`；支持长按连续触发，禁用方向键切换，不显示键盘焦点框 | array                                | `[]`                    |
|      `quickPosition`       | 快速填充组位置，`left` / `right` / `top` / `bottom`                                                                              | string                               | `left`                  |
|        `quickAttrs`        | 透传给快速填充按钮组；itemAttrs 覆盖全局 quickFill.itemAttrs，clearable 默认 true                                                | object                               | `{}`                    |
|       `tooltipAttrs`       | 选中项溢出提示 tooltip 额外属性                                                                                                  | object                               | `{}`                    |
|         `trigger`          | 下拉展开触发方式；`hover` 移入展开、移出收起，`focus` 聚焦展开                                                                   | `'click' / 'hover' / 'focus'`        | `'click'`               |
|         `content`          | 鼠标移入右侧说明图标时显示的提示内容                                                                                             | string                               | `''`                    |
|       `contentAttrs`       | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                                                                | object                               | `{}`                    |
| `dangerouslyUseHTMLString` | 是否将溢出提示和说明提示的内容按白名单 HTML 字符串渲染，`false` 时按纯文本                                                       | boolean                              | `true`                  |
|          `rules`           | 校验规则，写法同 s-form；`required: true` 显示星号，`trigger: []` 只手动校验                                                     | array / object                       | `[]`                    |
|        `errorMode`         | 错误显示方式；`toast` 用顶部 `$toast`，只在手动校验时提示                                                                        | `'inline' / 'toast'`                 | `'inline'`              |

### 事件

|       事件名        | 说明                                                                                                                                                  |
| :-----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `update:modelValue` | 选中值变化时触发                                                                                                                                      |
|      `change`       | 值变化时触发；`emitChangeOnSame` 开启时再次选择当前值也会触发                                                                                         |
|   `changeSelect`    | 组件内部切换选项时触发，参数为 `{ value, label, option, index }`；多选时各字段为数组，清空时为 `undefined`；`emitChangeOnSame` 开启时同值选择也会触发 |
|   `quick-select`    | 点击快速填充值时触发，参数为 `(value, option, index)`                                                                                                 |

命名事件函数需要显式标注类型，TypeScript 无法从模板事件反向推断脚本区函数参数。组件库已导出 `SSelectChangeContext`：

```ts
import type { SSelectChangeContext } from 'sybz-components'

function changeSelect({ value, label, option, index }: SSelectChangeContext) {
  console.log(value, label, option, index)
}
```

### 方法

| 方法名          | 说明                                                                                       | 参数 |
| --------------- | ------------------------------------------------------------------------------------------ | ---- |
| `validate`      | 触发必填校验并返回是否通过；toast 模式失败时弹顶部提示，传 `{ showMessage: false }` 可静默 | -    |
| `clearValidate` | 清除错误态和错误文案                                                                       | -    |

### 说明

- 组件基于 `el-select` 封装，绝大多数原生属性都可以直接透传。
- 多选模式下支持全选、反选和上下快速切换；全选栏中除反选按钮外的任意位置均可切换全选状态。在 `s-form` 中，多选框与快速切换按钮会随标签换行一起增高。
- 默认推荐使用 `options` 配置；未传 `options` 时，也支持在默认插槽中直接书写 `el-option`。
- `quickOptions` 目前在单选模式显示，多选模式下隐藏，避免把单个值误写进多选数组。
- 在 `s-form` 内请使用字段的 `required` / `rules`，星号和错误由 `el-form-item` 渲染。

### 问题

1. "value-on-clear": 清空选项的值; 设置清空选项的值。组件默认值是 undefined
