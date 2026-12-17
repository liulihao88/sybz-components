# checkbox多选框组件

[https://element-plus.org/zh-CN/component/checkbox.html](https://element-plus.org/zh-CN/component/checkbox.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-checkbox v-model="checkboxValue" :options="options"></s-checkbox>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-checkbox v-model="checkboxValue" :options="options"></s-checkbox>`。属性：`options` 类型 `array`，默认值 `[]`。
checkbox/base
:::

### other

::: other
checkbox/other
:::

### disabled（variant 默认值：checkbox）

:::demo 展示按钮形式与自定义禁用。基础写法：`<s-checkbox v-model="checkboxValue" :options="options" variant="button" :customDisabled="customDisabled"></s-checkbox>`。属性：`variant` 可选 `checkbox / button`，默认值 `checkbox`；`customDisabled` 类型 `({ option, index, value }) => boolean`，默认值 `undefined`。
checkbox/disabled
:::

### 插槽用法

:::demo 展示插槽内容定制。基础写法：`<s-checkbox v-model="value" :options="options" size="large"></s-checkbox>`。插槽：按示例中的插槽名定制内容。
checkbox/slot
:::

### 自定义间距 gap（默认未设置）

:::demo 展示自定义配置。基础写法：`<s-checkbox v-model="value" :options="options" :gap="horizontalGap"></s-checkbox>`。属性：`gap` 支持单值或 `[水平, 垂直]` 数组，数组项支持 `true / false / small / default / large / 数字 / 带单位长度`；单值只控制水平间距，垂直间距保持 `8px`，默认值为空字符串（沿用原样式）。`variant="button"` 且 `border=false` 时按钮水平相连，`gap` 不生效；超出宽度可横向滚动，滚动条隐藏。
checkbox/customGap
:::

### 数量限制（min / max 默认未设置）

:::demo min 阻止减少到下限以下，max 阻止增加到上限以上；示例至少 2 项、至多 3 项；设置任一限制时默认隐藏全选/反选，显式开启后全选/反选同样遵守限制。
checkbox/limits
:::

### 主题（theme 默认值：default）

:::demo
checkbox/theme
:::

### 属性

|          属性名          | 说明                                                                                      | 类型                                            | 默认值                             |
| :----------------------: | ----------------------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------- |
|          `min`           | 最少选择数量，减少到限制以下时提示“最少选 x 个”                                           | number                                          | 未设置                             |
|          `max`           | 最多选择数量，超出时提示“最多选 x 个”；全选/反选也遵守限制                                | number                                          | 未设置                             |
|           type           | options参数的类型, 可以设置为simple                                                       | string                                          | -                                  |
|          title           | 左侧文字标题，普通和 button 模式样式一致                                                  | string                                          | -                                  |
|         required         | 标题左侧显示红色必填星号                                                                  | boolean                                         | `false`                            |
|      compTitleStyle      | 标题文字的自定义样式                                                                      | object                                          | -                                  |
|         content          | 鼠标移入标题右侧说明图标时显示的提示内容                                                  | string                                          | `''`                               |
|      `contentAttrs`      | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                         | object                                          | `{}`                               |
| dangerouslyUseHTMLString | 是否将说明提示的 `content` 按白名单 HTML 字符串渲染，`false` 时按纯文本                   | boolean                                         | `true`                             |
|         options          | checkbox的选项                                                                            | object                                          | {}                                 |
|         variant          | 展示形式，可选 `checkbox` / `button`                                                      | string                                          | checkbox                           |
|          border          | 开启后优先于 variant，使用带边框的普通选项和全选项；单项设置优先                          | boolean                                         | `false`                            |
|          label           | 显示的文本对应的字段                                                                      | string                                          | label                              |
|          value           | 后台的值需要的字段                                                                        | string                                          | value                              |
|         showAll          | 是否显示全选/反选；设置 min 或 max 时默认 false，显式值优先；仅操作可选项，保留禁用项原值 | boolean                                         | true（设置 min 或 max 时为 false） |
|          attrs           | 控制el-checkbox组件的参数                                                                 | object                                          | {}                                 |
|      customDisabled      | 自定义禁用，参数为 `{ option, index, value }`                                             | `(context) => boolean`                          | -                                  |
|       customLabel        | 自定义 label，参数为 `{ option, index, value }`                                           | function                                        | -                                  |
|           gap            | 单值控制水平间距；数组按 `[x, y]` 控制水平和垂直间距                                      | boolean / string / number / 二元数组            | -                                  |
|          theme           | 主题样式                                                                                  | `default` / `chenghua` / `shijingshan` / `sybz` | `default`                          |
|           size           | 多选尺寸，支持顶层传入和全局默认配置；`mini` 为紧凑尺寸                                   | `''` / `mini` / `large` / `default` / `small`   | `''`                               |

### 事件

| 属性名 | 说明                                       | 类型     |
| :----: | ------------------------------------------ | -------- |
| change | 有效选择变更时触发一次，参数为完整选中数组 | Function |

### Slots插槽

| 插槽名  | 说明                                                                             |
| :-----: | -------------------------------------------------------------------------------- |
| default | 默认插槽支持直接传入 el-checkbox / el-checkbox-button，并参与全选/反选和禁用统计 |
