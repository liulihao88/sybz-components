# switch切换组件

[https://element-plus.org/zh-CN/component/switch.html](https://element-plus.org/zh-CN/component/switch.html)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-switch v-model="cc"></s-switch>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-switch v-model="cc"></s-switch>`。属性：`text` 类型 `string`，默认值 `''`，作为 `active-text` / `inactive-text` 的兜底；`active-text` 类型 `string`，默认值 `''`；`inactive-text` 类型 `string`，默认值 `''`。
switch/base
:::

### 其他用法（title 默认 ''，required 默认 false，text 默认 ''，height 默认 ''）

::: other
switch/other
:::

### 主题（theme 默认值：default）

:::demo
switch/theme
:::

### 异步切换

:::demo
switch/async
:::

### 属性

|     属性名     | 说明                                                                                | 类型               | 默认值  |
| :------------: | ----------------------------------------------------------------------------------- | ------------------ | ------- |
|     title      | 开关左侧标题，与 `s-radio` 的标题样式一致                                           | string             | `''`    |
|    required    | 标题左侧显示红色必填星号                                                            | boolean            | `false` |
| compTitleStyle | 标题文字的自定义样式                                                                | object             | `{}`    |
|  active-text   | switch 打开时的文字描述；显式设置时优先于 `text`                                    | string             | ''      |
| inactive-text  | switch 的状态为 off 时的文字描述；显式设置时优先于 `text`                           | string             | ''      |
|      text      | 开关打开和关闭时的统一文案                                                          | string             | ''      |
| before-change  | switch 状态改变前的钩子，返回 `false` 或 Promise 解析为 `false` / reject 时停止切换 | boolean / Function | -       |
|     width      | switch 轨道宽度                                                                     | string / number    | `''`    |
|     height     | switch 轨道高度                                                                     | string / number    | `''`    |

### 方法

| 属性名 | 说明                            | 类型     |
| :----: | ------------------------------- | -------- |
| change | switch 状态发生变化时的回调函数 | Function |

### 说明

- 组件内部会接管 `before-change`，自动处理异步切换时的 `loading` 状态；外部传入的 `loading` 会与内部 loading 合并。
- `before-change` 返回 `false`，或 Promise 解析为 `false` / reject 时阻止切换。
- `text` 是 `active-text` / `inactive-text` 的兜底，显式设置时优先。
- 默认透传 `inline-prompt`，并将文案显示在开关两侧。
- 透传 `ElSwitch` 的 `active` / `inactive` / `active-action` / `inactive-action` 插槽。

### 宽高布尔写法

`w` / `width`、`h` / `height` 控制开关轨道尺寸。裸写或传入 `true` 表示 `100%`，传入 `false` 表示不设置；也可传数字或 CSS 长度。未传时使用 Element Plus 默认尺寸。
