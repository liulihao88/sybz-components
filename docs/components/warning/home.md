# warning警告组件

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-warning content="这是基础用法" title="我是title"></s-warning>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 展示基础用法。基础写法：`<s-warning content="这是基础用法" title="我是title"></s-warning>`。
warning/base
:::

### other

::: other
warning/other
:::

### 主题（theme 默认值：default）

:::demo
warning/theme
:::

### 插槽

:::demo 正文优先级：content 插槽 > 默认插槽 > content 属性（默认空字符串）；extra 插槽显示在标题右侧。
warning/slot
:::

### 属性

|          属性名          | 说明                                                                            | 类型                         | 默认值    |
| :----------------------: | ------------------------------------------------------------------------------- | ---------------------------- | --------- |
|          title           | 标题内容                                                                        | string                       | `''`      |
|          extra           | 标题右侧内容，也可使用 extra 插槽                                               | string                       | `''`      |
|          theme           | 主题样式，支持 `default` / `chenghua` / `shijingshan` / `sybz`                  | string                       | `default` |
|           type           | 提示类型，未知值回退 primary；支持 `primary/success/info/simple/warning/danger` | string                       | `primary` |
|         content          | 显示的正文内容                                                                  | string                       | `''`      |
| dangerouslyUseHTMLString | 是否将 `title`、`extra`、`content` 作为 HTML 或已注册组件标签处理               | boolean                      | `true`    |
|           icon           | true 使用默认图标、false 隐藏，或直接传图标名称 / 组件                          | boolean / string / Component | `true`    |
|           size           | 组件尺寸，支持 `mini/small/default/large`                                       | string                       | `default` |
|       customStyle        | 自定义样式对象                                                                  | object                       | `{}`      |
|        iconAttrs         | 图标额外属性，color 优先于图标 type 和提示类型                                  | object                       | `{}`      |

### Slots

| 插槽名  | 说明                                          |
| :-----: | --------------------------------------------- |
| default | 正文简写，等同 content 插槽；content 插槽优先 |
|  title  | 自定义标题内容                                |
|  extra  | 自定义标题右侧内容，优先于 extra 属性         |
| content | 自定义正文内容，优先于默认插槽和 content 属性 |
|  icon   | 自定义图标                                    |

### 通用尺寸样式

`w` / `width` 裸写或传入 `true` 表示宽度 `100%`；`h` / `height` 裸写或传入 `true` 表示高度 `100%`。传入 `false` 表示不设置该尺寸；也可传数字或 CSS 长度。宽高由 `useStyleProps` 统一处理；未传宽度时通过 CSS 默认铺满容器。百分比高度需要父容器有明确高度。
