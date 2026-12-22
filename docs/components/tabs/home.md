# tabs切换组件

[Element Plus Tabs Documentation](https://element-plus.org/zh-CN/component/tabs.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-tabs :options="navList"></s-tabs>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-tabs :options="navList"></s-tabs>`。属性：`options` 类型 `array`，默认值 `[]`。
tabs/base
:::

### other

:::demo 展示 Element Plus Tabs 属性透传及右侧文字。基础写法：`<s-tabs :options="navList" :type="type" :stretch="stretch" extra="右侧说明"></s-tabs>`。`extra` 类型为 `string / number`，默认无内容；`type`、`stretch` 等继承 `el-tabs`。
tabs/other
:::

### 主题（theme 默认值：default）

:::demo
tabs/theme
:::

### 尺寸

:::demo 展示尺寸配置。基础写法：`<s-tabs :options="navList" size="small"></s-tabs>`。属性：`size` 可选 `mini / small / default / large`，默认值 `default`；移动端默认尺寸更紧凑。
tabs/size
:::

### 胶囊类型

:::demo 展示胶囊类型切换，激活胶囊会从当前项平滑滑动到目标项。基础写法：`<s-tabs v-model="defaultActiveTab" :options="navList" type="capsule"></s-tabs>`。属性：`type` 可选 `'' / capsule / card / border-card`，默认值 `''`；`size` 可选 `mini / small / default / large`，默认值 `default`。
tabs/capsule
:::

### 胶囊类型内容过多

:::demo 当页签内容超过容器宽度时，左右箭头覆盖在标签栏两端。小图标没有底色，周围有轻微阴影；对应箭头隐藏时，标签文字会重新显示到边缘。胶囊类型保留激活项的平滑滑动效果。基础写法：`<s-tabs type="capsule" :options="options" header-margin="0" />`。属性：`type` 可选值 `capsule`，默认值 `''`；`options` 类型 `array`，默认值 `[]`；`headerMargin` 类型 `string / number`，默认值 `undefined`，数字按 px 处理。
tabs/capsuleOverflow
:::

### 胶囊类型主题圆角

:::demo `capsule-theme` 保持胶囊类型的布局和交互，仅将圆角改为跟随当前主题的基础圆角。基础写法：`<s-tabs :options="navList" type="capsule-theme"></s-tabs>`。属性：`type` 可选 `capsule / capsule-theme`，默认值 `''`。
tabs/capsuleTheme
:::

### 通常用法

:::demo 展示通常用法配置。基础写法：`<s-tabs :options="navList" v-model="navName" @tabChange="tabChange"></s-tabs>`。属性：`options` 类型 `array`，默认值 `[]`。
tabs/usually
:::

### Slots

:::demo 展示插槽内容定制。基础写法：`<s-tabs :options="navList"><template #extra><s-button>操作</s-button></template></s-tabs>`。`extra` 插槽在页签头部右侧显示自定义元素，优先于同名属性；不传 `extra` 属性时默认无内容。
tabs/slot
:::

### Trigger `click|hover`

:::demo 展示触发方式。基础写法：`<s-tabs :options="navList" trigger="hover" v-model="navValue"></s-tabs>`。属性：`trigger` 可选 `click / hover`，默认值 `click`。
tabs/trigger
:::

### children `支持嵌套 el-tab-pane`

:::demo 展示children `支持嵌套 el-tab-pane`配置。基础写法：`<s-tabs v-model="activeName" class="demo-tabs" default-value="third" @tab-click="handleClick" :options="tabs"></s-tabs>`。属性：`options` 类型 `array`，默认值 `[]`。
tabs/children
:::

### addRemove

:::demo 展示动态增删页签。基础写法：`<s-tabs v-model="editableTabsValue" type="card" class="demo-tabs" closable @tab-remove="removeTab"></s-tabs>`。属性：`closable` 可选 `true / false`，默认值按 Element Plus Tabs 配置。
tabs/addRemove
:::

### 位置

可以通过 tab-position 设置标签的位置

标签一共有四个方向的设置 tabPosition="left|right|top|bottom"

:::demo 展示位置配置。基础写法：`<s-tabs :options="navList" :tab-position="tabPosition"></s-tabs>`。属性：`options` 类型 `array`，默认值 `[]`。
tabs/location
:::

### 自定义高度

:::demo 展示组件完整跟随父容器高度。基础写法：`<s-tabs height="100%" type="capsule" :options="navList"></s-tabs>`。属性：`height` 类型 `string / number`，默认值 `''`；数字按 px 处理，字符串支持 `100%` 等 CSS 高度。胶囊外框使用固定的 `4px` 内边距，上下左右始终一致，不随组件高度变化。
tabs/height
:::

### 属性

|     属性名     | 说明                                                                        | 类型                                            | 默认值                             |
| :------------: | --------------------------------------------------------------------------- | ----------------------------------------------- | ---------------------------------- |
|  `modelValue`  | 当前激活 tab，空字符串、`null` 或 `undefined` 表示不选中任何项              | string / number / boolean / null                | `''`                               |
|   `options`    | 标签页配置                                                                  | array                                           | `[]`                               |
|    `label`     | 标签标题字段名                                                              | string                                          | `label`                            |
|    `value`     | 标签值字段名                                                                | string                                          | `value`                            |
|   `subAttrs`   | 透传给 `el-tab-pane` 的属性                                                 | object                                          | `{}`                               |
|   `trigger`    | 切换触发方式，支持 `click` / `hover`                                        | string                                          | `click`                            |
|     `type`     | 标签类型，支持 `capsule` 和 Element Plus 原生 `card` / `border-card` 等类型 | string                                          | 按内部组件或 Element Plus 对应属性 |
|    `theme`     | 主题样式，支持 `default` / `chenghua` / `shijingshan` / `sybz`              | `default` / `chenghua` / `shijingshan` / `sybz` | `default`                          |
|     `size`     | 尺寸，支持 `mini` / `small` / `default` / `large`                           | string                                          | `default`                          |
|    `width`     | 组件宽度，数字按 px 处理                                                    | string / number                                 | `''`                               |
|    `height`    | 组件高度，数字按 px 处理，也支持 `100%` 等 CSS 高度                         | string / number                                 | `''`                               |
| `headerMargin` | 页签头部外边距，数字按 px 处理，也支持完整 CSS margin                       | string / number                                 | `undefined`                        |
|    `extra`     | 页签头部右侧内容，`extra` 插槽优先                                          | string / number                                 | 未设置                             |

### 事件

|       事件名        | 说明                    |
| :-----------------: | ----------------------- |
| `update:modelValue` | 当前激活 tab 变化时触发 |

### 插槽

|      插槽名      | 说明                                   |
| :--------------: | -------------------------------------- |
|    `default`     | 自定义整个 tabs 内容                   |
|    `${value}`    | 自定义每个 tab-pane 内容，名称为选项值 |
| `${value}-label` | 自定义每个 tab 标题区域                |
|     `extra`      | 页签头部右侧的自定义元素               |
