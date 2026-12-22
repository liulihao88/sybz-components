# Tooltip 文字提示组件

`s-tooltip` 基于 Element Plus `el-tooltip` 封装，额外提供了“文本溢出时才显示提示”和“多行省略”能力，适合表格列、描述信息、按钮说明等场景。

[Element Plus Tooltip 文档](https://element-plus.org/zh-CN/component/tooltip.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-tooltip width="100" content="这是一段比较长的提示文本，默认只展示单行，超出当前宽度后鼠标移入会显示完整内容。" placement="right"></s-tooltip>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-tooltip width="100" content="这是一段比较长的提示文本，默认只展示单行，超出当前宽度后鼠标移入会显示完整内容。" placement="right"></s-tooltip>`。`placement` 继承 tooltip 配置。
tooltip/base
:::

### 控制弹出层内容宽度（popperStyle 默认值：Element Plus 默认样式）

`s-tooltip` 的 `width` 用于控制触发文本区域的宽度；要调整弹出层内容宽度，可通过透传属性 `popperStyle` 设置。拖动滑块查看内容区域宽度和自动换行效果。

:::demo 基础写法：`<s-tooltip :popper-style="{ width: '240px', maxWidth: '240px', whiteSpace: 'normal' }" />`。属性：`width` 类型 `string`，默认值 `100%`，控制触发文本区域；`popperStyle` 类型 `object`，默认值未设置，用于设置弹出层样式；示例滑块 `contentWidth` 范围 `120–480`，步长 `20`，默认值 `240`。
tooltip/width
:::

### 自定义文本样式

:::demo `class` 会应用到 `s-tooltip` 的文本触发节点，可直接设置默认插槽文本的颜色、字号和字重，也支持调用方的 scoped 样式。基础写法：`<s-tooltip class="tooltip-custom-text" content="这是自定义文本样式">这是自定义文本样式</s-tooltip>`。属性：`class` 支持 Vue 标准的 `string / array / object`，默认值为空。
tooltip/class
:::

### 通常用法

:::demo 展示通常用法配置。基础写法：`<s-tooltip width="220px" placement="right" show-arrow content="这是一段比较长的提示文本，默认只展示单行，超出当前宽度后鼠标移入会显示完整内容。" />`。`placement` 继承 tooltip 配置。
tooltip/usually
:::

### 主题与点击事件

:::demo 展示主题切换。基础写法：`<s-tooltip content="默认 dark 主题，文本超出宽度时会显示完整内容。" width="200px" placement="bottom" />`。
tooltip/theme
:::

### 最大行数

:::demo 展示最大行数配置。基础写法：`<s-tooltip :content="longText" width="220px" :line-clamp="2" placement="top" />`。属性：`width` 类型 `string / number`，默认值 `''`。
tooltip/lineClamp
:::

### 触发方式

:::demo 展示触发方式配置。基础写法：`<s-tooltip content="默认使用 hover 触发" trigger="hover"></s-tooltip>`。属性：`trigger` 继承弹层触发方式配置；移动端未显式指定时默认点击触发。
tooltip/trigger
:::

### 延迟触发

:::demo 展示延迟触发配置。基础写法：`<s-tooltip content="鼠标移入 1 秒后显示 tooltip" :show-after="1000"></s-tooltip>`。
tooltip/delay
:::

### 自定义主题和禁用状态

:::demo 展示禁用状态。基础写法：`<s-tooltip content="默认暗色主题" placement="top"></s-tooltip>`。
tooltip/other
:::

### 显示 HTML / VNode 内容

:::demo 展示显示 HTML / VNode 内容配置。基础写法：`<s-tooltip width="220px" :dangerouslyUseHTMLString="true" :content="rawHtml">HTML 字符串内容</s-tooltip>`。`dangerouslyUseHTMLString` 可选 `true / false`，默认值 `true`；设为 `false` 时按纯文本渲染。
tooltip/html
:::

### 自定义插槽

:::demo 展示插槽内容定制。基础写法：`<s-tooltip placement="right"></s-tooltip>`。插槽：按示例中的插槽名定制内容。
tooltip/slot
:::

### 受控模式

:::demo 展示受控模式配置。基础写法：`<s-tooltip :visible="visible" content="当前 tooltip 由外部 visible 状态完全控制" placement="top"></s-tooltip>`。属性：`placement` 继承 tooltip 配置。
tooltip/visible
:::

| 配置项                             | 可选值          | 默认值              | 说明                                |
| ---------------------------------- | --------------- | ------------------- | ----------------------------------- |
| `tooltip.width`                    | string          | `100%`              | 默认文本触发区域最大宽度            |
| `tooltip.lineClamp`                | string / number | `1`                 | 默认文本区域最大展示行数            |
| `tooltip.effect`                   | string          | `dark`              | tooltip 主题                        |
| `tooltip.placement`                | string          | Element Plus 默认值 | tooltip 弹出位置                    |
| `tooltip.showAfter`                | number          | `0`                 | 延迟显示时间，单位毫秒              |
| `tooltip.dangerouslyUseHTMLString` | boolean         | `true`              | 是否将 `content` 按 HTML 字符串渲染 |

### 组件属性

|           属性名           | 说明                                       | 类型            | 默认值 |
| :------------------------: | ------------------------------------------ | --------------- | ------ |
|          `width`           | 默认文本触发区域最大宽度；不控制弹出层宽度 | string          | `100%` |
|        `lineClamp`         | 默认文本区域最大展示行数，`1` 表示单行省略 | string / number | `1`    |
|         `showSlot`         | 是否渲染默认触发内容区域                   | boolean         | `true` |
|          `effect`          | tooltip 主题，会透传给 `el-tooltip`        | `dark/light`    | `dark` |
| `dangerouslyUseHTMLString` | 是否将 `content` 按 HTML 字符串渲染        | boolean         | `true` |

### 常用透传属性

|     属性名     | 说明                                                                | 类型                                                                                                                              | 默认值              |
| :------------: | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
|   `content`    | 提示内容；未传默认插槽时，也会作为默认展示文本                      | string / VNode                                                                                                                    | -                   |
|  `placement`   | tooltip 弹出位置                                                    | `top / top-start / top-end / bottom / bottom-start / bottom-end / left / left-start / left-end / right / right-start / right-end` | bottom              |
|   `trigger`    | 触发方式，支持单个值或数组                                          | string / string[]                                                                                                                 | Element Plus 默认值 |
|  `show-after`  | 延迟显示时间，单位毫秒                                              | number                                                                                                                            | `0`                 |
|   `visible`    | 受控显示状态                                                        | boolean                                                                                                                           | -                   |
|   `disabled`   | 是否禁用 tooltip                                                    | boolean                                                                                                                           | `false`             |
| `popper-style` | 弹出层样式；可用 `width / maxWidth / whiteSpace` 控制内容宽度和换行 | object / string                                                                                                                   | Element Plus 默认值 |
| `raw-content`  | Element Plus 原生 HTML 解析属性，仍支持透传                         | boolean                                                                                                                           | `false`             |

### 事件

| 事件名  | 说明                   |
| :-----: | ---------------------- |
| `click` | 点击触发内容区域时触发 |

### 插槽

|  插槽名   | 说明                                          |
| :-------: | --------------------------------------------- |
| `default` | 自定义触发区域；常用于包裹按钮、图标等元素    |
| `trigger` | 直接渲染触发节点，需同时设置 `showSlot=false` |
| `content` | 自定义 tooltip 内容                           |

### 说明

- 未传默认插槽时，组件会把 `content` 作为展示文本，并在文本超出可视区域后才显示 tooltip。
- `class/style` 应用在外层触发节点，内部内容不会重复应用这些样式。设置外层样式时，弹层按内部内容的可见范围定位，排除外层 margin、padding 和被省略的文本部分；居中 placement 的箭头对齐可见内容中心，边界避让时由 Element Plus 调整。
- 传入默认插槽后，tooltip 会按正常交互触发，不再做文本溢出判断。
- 设置 `showSlot=false` 并使用 `trigger` 插槽时，触发节点会直接作为 tooltip 定位元素，不添加文本包裹层。
- 设置 `lineClamp` 大于 `1` 后，会按最大行数进行多行省略；超出可视高度时同样会显示 tooltip。
- `lineClamp` 只作用于组件默认渲染的文本区域，不影响自定义触发插槽的布局。
- `content` 支持字符串、HTML 字符串、VNode，以及 `content` 插槽形式的动态内容。
- 更多配置请参考 Element Plus Tooltip 文档。

### 宽高布尔写法

`w` / `width` 裸写或传入 `true` 表示宽度 `100%`。传入 `false` 表示不设置该尺寸；也可传数字或 CSS 长度。未传时沿用组件属性表中的默认值。百分比高度需要父容器有明确高度。
