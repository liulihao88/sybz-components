# radio 单选组件

[Element Plus Radio 组件文档](https://element-plus.org/zh-CN/component/radio.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-radio v-model="value" :options="options" />' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-radio v-model="value" :options="options" />`。属性：`options` 类型 `array`，默认值 `[]`。
radio/base
:::

### other

::: other
radio/other
:::

### disabled

:::demo 展示禁用状态。基础写法：`<s-radio v-model="value" :options="options" :customDisabled="customDisabled" />`。属性：`options` 类型 `array`，默认值 `[]`；`customDisabled` 类型 `({ option, index, value }) => boolean`，默认值 `undefined`。
radio/disabled
:::

### 使用type

:::demo 展示 `type`。基础写法：`<s-radio v-model="value" type="boolean" />`。属性：`type` 可选 `'' / simple / boolean`，默认值 `''`。
radio/type
:::

### 多个属性的用法（variant 默认值：radio）

:::demo 展示多个属性的用法配置。基础写法：`<s-radio v-model="value" :options="options" value="id" label="name" variant="button" size="small" @change="change" :subAttrs="{ disabled: 'isDis' }" />`。属性：`variant` 可选 `radio / button`，默认值 `radio`；`options` 类型 `array`，默认值 `[]`；`value` 类型 `string / number / boolean`，默认值按组件配置。
radio/multyAttrs
:::

### 高级写法：动态 label 和选项样式（variant 默认值：radio）

:::demo 展示 button 模式下使用独立语义色，通过 `computed` 动态生成 label，并为每项设置 class。基础写法：`<s-radio v-model="status" variant="button" :options="statusOptions" />`。属性：`variant` 可选 `radio / button`，默认值 `radio`；option 的 `type` 可选 `primary / success / warning / danger / info`，默认值 `undefined`；`color` 类型 `string`，默认值为 type 或主题主色；`class` 类型 `string / string[] / object`，默认值 `undefined`；`style` 类型 `object`，默认值 `undefined`。
radio/advanced
:::

### Slots

:::demo 展示插槽内容定制。基础写法：`<s-radio v-model="value" :options="options" size="large" @change="change"></s-radio>`。插槽：按示例中的插槽名定制内容。
radio/slot
:::

### 选项间距（普通 radio 默认 16px，button 连续单行）

:::demo 普通 radio 使用 `gap` 设置选项间距并允许换行；border=false 时 button 无间距、单行排列，超出时可横向滚动。基础写法：`<s-radio v-model="value" :options="options" :gap="16" />`。属性：`gap` 支持单值或 `[水平, 垂直]` 数组，数组项支持 `true / false / small / default / large / 数字 / 带单位长度`；数字按 `px` 处理，普通 radio 默认值 `16px`，button 忽略 `gap`。
radio/gap
:::

### 主题（theme 默认值：default）

:::demo
radio/theme
:::

### 属性

|           属性名           | 说明                                                                             | 类型                                          | 默认值                             |
| :------------------------: | -------------------------------------------------------------------------------- | --------------------------------------------- | ---------------------------------- |
|        `itemAttrs`         | 每项公共属性，支持 style.width、style.padding、class；单项配置优先               | object                                        | `{}`                               |
|        `clearable`         | 再次点击已选项取消选中，清空值由 `valueOnClear` 决定                             | boolean                                       | `false`                            |
|       `valueOnClear`       | 清空时写入的值，函数则写入其返回值；`()` => `undefined` 可覆盖全局配置           | string / number / boolean / null / Function   | `undefined`                        |
|          `title`           | 左侧标题，支持白名单 HTML 和组件标签（如 `<s-tag>`）                             | string                                        | -                                  |
|         `required`         | 标题左侧显示红色必填星号                                                         | boolean                                       | `false`                            |
|      `compTitleStyle`      | 标题文字的自定义样式                                                             | object                                        | `{}`                               |
|         `content`          | 鼠标移入标题右侧说明图标时显示的提示内容                                         | string                                        | `''`                               |
|       `contentAttrs`       | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                | object                                        | `{}`                               |
| `dangerouslyUseHTMLString` | 是否解析 `title` 和说明提示 `content` 中的 HTML / 组件标签；`false` 时显示纯文本 | boolean                                       | `true`                             |
|           `type`           | 数据类型，支持 `''` / `simple` / `boolean`                                       | string                                        | `''`                               |
|          `theme`           | 主题样式，支持 `default` / `chenghua` / `shijingshan` / `sybz`                   | string                                        | `default`                          |
|         `variant`          | 展示形式，支持 `radio` / `button`                                                | string                                        | `radio`                            |
|         `options`          | 单选项列表，支持对象数组或基础值数组                                             | RadioItem[] / string[] / number[] / boolean[] | `[]`                               |
|          `border`          | 开启后优先于 variant，使用带边框的普通单选项                                     | boolean                                       | `false`                            |
|           `gap`            | 普通 radio 单值控制双向间距，数组按 `[x, y]` 分别控制；button 忽略               | string / number / 二元数组                    | 普通 radio：`16px`；button：不生效 |
|           `size`           | 单选尺寸，支持顶层传入和全局默认配置；`mini` 为紧凑尺寸                          | `''` / `mini` / `large` / `default` / `small` | `''`                               |
|          `value`           | 选项值字段名                                                                     | string / number / boolean                     | `value`                            |
|          `label`           | 选项展示字段名                                                                   | string / number / boolean                     | `label`                            |
|       `customLabel`        | 自定义显示内容，参数为 `{ option, index, value }`                                | `(context) => any`                            | -                                  |
|      `customDisabled`      | 自定义禁用，参数为 `{ option, index, value }`                                    | `(context) => boolean`                        | -                                  |
