# 卡片组件

## Hidden Title {.md-hidden}

<DocBasicUsage code='<SCard title="基础用法"></SCard>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<SCard title="基础用法"></SCard>`。属性：`title` 类型 `string`，默认值 `''`。
card/base
:::

### 阴影和 Hover 动画（shadow 默认值 `never`，hoverAnimation 默认值 `false`）

:::demo 展示阴影和鼠标移入动画。基础写法：`<SCard shadow="hover" hover-animation title="阴影与 Hover 动画"></SCard>`。属性：`shadow` 可选 `always / never / hover`，默认值 `never`；`hoverAnimation` 可选 `true / false`，默认值 `false`。
card/shadow
:::

### 透明背景（transparent 默认值 `false`）

:::demo 展示透明背景布局。基础写法：`<SCard transparent title="透明背景"></SCard>`。属性：`transparent` 可选 `true / false`，默认值 `false`。
card/transparent
:::

### 主题（theme 默认值：default）

:::demo
card/theme
:::

### 展开和收缩

:::demo 展示展开和收缩配置。基础写法：`<SCard :collapsible="true"></SCard>`。
card/callapse
:::

### 自适应高度

:::demo 展示固定高度配置。基础写法：`<SCard title="固定高度并滚动内容" height="280"></SCard>`。属性：`height` 类型 `string / number`，默认值 `''`；设置后卡片保持固定高度，默认由 body 区域滚动内容。
card/customLayout
:::

### slot插槽

:::demo 展示插槽内容定制。基础写法：`<SCard collapsible :boxStyle="{ border: 'none' }"></SCard>`。插槽：按示例中的插槽名定制内容。
card/slot
:::

### body正方形

:::demo 展示body正方形配置。基础写法：`<SCard title="租户容量配额" class="w-300 h-500"></SCard>`。属性：`title` 类型 `string`，默认值 `''`。
card/square
:::

### 合并区块间距（mergeSections 默认值 `false`）

:::demo 去掉头部下边框和底部上边框，并将相邻区块重复的上下间距合并为一份。基础写法：`<SCard title="已合并区块" merge-sections></SCard>`。属性：`mergeSections` 可选 `true / false`，默认值 `false`。
card/mergeSections
:::

### 副标题与右侧文字（subTitle / extra 默认值：空字符串）

在默认头部直接传入字符串。基础写法：`<SCard title="服务概览" sub-title="实时数据" extra="查看详情">卡片内容</SCard>`。

:::demo 属性：`title`、`subTitle`、`extra` 类型均为 `string`，默认值均为 `''`。
card/titleExtra
:::

### 其他属性：size 与 append（默认值分别为 `default`、`''`）

`size` 控制内边距，基础写法：`<SCard :size="20"></SCard>`。可选 `small / default / large`，也支持数字和 CSS 长度，默认 `default`；移动端默认内边距更紧凑。`append` 显示在主标题右侧，样式与 `s-title` 的追加内容一致；基础写法：`<SCard title="服务概览" append="草稿">卡片内容</SCard>`，类型为字符串，默认 `''`。设置了 `append` 时，即使没有 `title` 也会显示默认头部。

:::demo 在同一示例中切换 `size` 与 `append` 文本。`append` 可传任意字符串，默认 `''`；示例可选空字符串、`草稿`、`已发布`。
card/other
:::

### API

|          属性名          | 说明                                                          | 类型                                            | 默认值    |
| :----------------------: | ------------------------------------------------------------- | ----------------------------------------------- | --------- |
| `v-model` / `modelValue` | 折叠状态，`true` 表示收起                                     | boolean                                         | `false`   |
|          `size`          | 内边距尺寸，支持预设值或可被 `processWidth` 处理的 padding 值 | `small` / `default` / `large` / string / number | `default` |
|         `height`         | 卡片外层高度；设置后内容区在固定高度内滚动                    | string / number                                 | `''`      |
|         `title`          | 默认头部标题，传入后会使用 `s-title` 渲染                     | string                                          | `''`      |
|        `subTitle`        | 默认头部副标题，传给 `s-title` 使用 SafeHtml 渲染             | string                                          | `''`      |
|         `append`         | 主标题右侧的追加文本，样式与副标题一致                        | string                                          | `''`      |
|         `extra`          | 默认头部右侧文字，传给 `s-title`                              | string                                          | `''`      |
|     `hoverAnimation`     | 鼠标移入容器时是否启用轻微上浮动画                            | boolean                                         | `false`   |
|         `shadow`         | 阴影显示时机，语义同 Element Plus Card                        | `always` / `never` / `hover`                    | `never`   |
|        `boxStyle`        | 最外层容器样式                                                | object                                          | `{}`      |
|      `headerStyle`       | 头部区域样式                                                  | object                                          | `{}`      |
|       `bodyStyle`        | 内容区域样式                                                  | object                                          | `{}`      |
|      `footerStyle`       | 底部区域样式                                                  | object                                          | `{}`      |
|      `transparent`       | 是否使用透明容器背景，同时去掉容器边框和阴影                  | boolean                                         | `false`   |
|         `border`         | 是否显示头部下边框                                            | boolean                                         | `true`    |
|     `mergeSections`      | 是否去掉头部、底部分割线，并合并相邻区块的上下间距            | boolean                                         | `false`   |
|         `scroll`         | 内容区是否自动撑开并滚动                                      | boolean                                         | `true`    |
|         `square`         | 卡片内容区按宽高最大值渲染为正方形                            | boolean                                         | `false`   |
|      `collapsible`       | 是否允许点击头部展开/收起                                     | boolean                                         | `false`   |
|    `collapseTrigger`     | 折叠触发区域                                                  | `icon` / `header`                               | `header`  |
|         `theme`          | 主题样式                                                      | `default` / `chenghua` / `shijingshan` / `sybz` | `default` |

### 事件

|       事件名        | 说明               | 回调参数               |
| :-----------------: | ------------------ | ---------------------- |
| `update:modelValue` | 折叠状态变化时触发 | `(collapsed: boolean)` |

### 插槽

|   插槽名    | 说明                                                              |
| :---------: | ----------------------------------------------------------------- |
|  `default`  | 内容区域                                                          |
|  `header`   | 自定义头部，会覆盖默认的 `title`、`subTitle`、`append` 和 `extra` |
| `sub-title` | 自定义默认头部副标题，优先于 `subTitle` 属性；`header` 插槽优先   |
|   `icon`    | 自定义折叠图标                                                    |
|  `footer`   | 底部区域                                                          |

### 说明

- 用于构建业务卡片容器，支持展开收起、插槽、自适应高度等常见场景。
- 只有设置 `collapsible` 后才允许展开 / 收起；默认点击右侧图标触发，如需整块头部可点击，可设置 `collapseTrigger="header"`。
- `header` 插槽默认会自动占满头部剩余宽度；开启 `collapsible` 后，右侧会为折叠图标预留空间，不需要额外手写 `width: 100%`。
- `scroll` 为 `true` 时内容区会设置 `flex: 1` 和 `overflow: auto`，适合放在固定高度容器中。

### 宽高布尔写法

`h` / `height` 裸写或传入 `true` 表示高度 `100%`。传入 `false` 表示不设置该尺寸；也可传数字或 CSS 长度。未传时沿用组件属性表中的默认值。百分比高度需要父容器有明确高度。
