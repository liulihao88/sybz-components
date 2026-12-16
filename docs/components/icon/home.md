# icon图标(默认支持222个图标集的超过38万个图标, 也就是iconify)

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-icon icon="delete"></s-icon>' />

## 属性事件插槽简介

<ApiIntro />

[Element Plus Icon Documentation](https://element-plus.org/zh-CN/component/icon.html)

### 基础用法

:::demo 展示基础用法。基础写法：`<s-icon icon="delete"></s-icon>`。`icon="plus"` 与 `icon="el-icon-plus"` 都会解析为同一个 Element Plus 图标，与 `s-button` 的 `icon` 规则一致。属性：`icon` 类型 `SIconValue`，默认值未设置，编辑器会提示 Element Plus 图标名，同时支持 Vue 图标组件和任意自定义名称；`content` 类型 `string`，默认值 `''`；`dangerouslyUseHTMLString` 可选 `true / false`，默认值 `true`。
icon/base
:::

### other

::: other
icon/other
:::

### 不同图标来源对比

| 来源           | 示例                                                                                                                           | 解析方式                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ------- |
| `spin`         | 无限旋转；true 为 2000ms，数字为每圈毫秒数，对象支持 duration（2000）、direction（normal / reverse）、timingFunction（linear） | boolean / number / object                            | `false` |
| Element Plus   | `<s-icon icon="plus" />`                                                                                                       | `plus` 自动解析为 Element Plus 图标                  |
| Iconify        | `<s-icon icon="tabler:settings" />`                                                                                            | 按 `集合:名称` 格式解析                              |
| CSS class      | `<s-icon icon="fas fa-home" />`                                                                                                | 含空格的 class 自动渲染为 `<i>`                      |
| 单个 CSS class | `<s-icon icon="fa-home" />`                                                                                                    | 自动识别为 CSS class；也可用 `source="css"` 显式指定 |
| Vue 组件       | `<s-icon :icon="Plus" />`                                                                                                      | 直接渲染传入的组件                                   |

单个字符串会优先匹配 Element Plus 图标名，匹配不到时自动按 CSS class 处理。若名称存在歧义，可使用 `source="css"` 或 `source="element-plus"` 显式指定来源。

### Iconify 图标（ https://icon-sets.iconify.design/ ）

Iconify 汇集了大量开源图标集。使用 `s-icon` 时不需要单独安装 `@iconify/vue`，也不需要导入每一个图标组件，只要提供图标名称即可。

在编辑器中悬浮 `s-icon` 标签时，类型签名顶部的 `Iconify图标查询` 会显示 `https://icon-sets.iconify.design/`。这是类型提示中的查询入口，无需作为组件属性传入。

#### 组件库默认推荐：Tabler Icons

`sybz-components` 默认推荐业务项目使用 [Tabler Icons](https://icon-sets.iconify.design/tabler/)，图标名称统一以 `tabler:` 开头，例如：

```vue
<s-icon icon="tabler:layout-dashboard" />
<s-icon icon="tabler:user" />
<s-icon icon="tabler:settings" />
<s-icon icon="tabler:search" />
<s-icon icon="tabler:trash" />
```

Tabler 很适合后台管理系统：它以线性图标为主，线宽、圆角和视觉尺寸比较统一，覆盖菜单、表格操作、表单、文件、用户、权限、数据看板等常见后台场景。

项目使用时遵循以下约定：

- 新增业务功能图标时，优先从 `tabler:*` 中选择。
- 同一个页面不要混用 `tabler:*`、`mdi:*`、`lucide:*` 等多套线性图标。
- 企业或产品 Logo 可以使用 `logos:*`，这是品牌图标的例外情况。
- 项目已有 Element Plus 图标不要求立即替换；新增或统一改造时优先使用 Tabler。

这里的“默认推荐”是组件库的视觉规范，不会偷偷修改图标名称。仍然需要写完整的 `tabler:图标名`，这样代码中可以直接看出图标来源。

#### 第一步：查找图标

优先打开 [Tabler Icons 图标集](https://icon-sets.iconify.design/tabler/)，搜索需要的图标并复制名称。例如首页图标的名称是 `tabler:home`。如果 Tabler 确实没有合适的图标，再到 [Iconify Icon Sets](https://icon-sets.iconify.design/) 的全部图标集中搜索。

Iconify 名称由两部分组成，中间使用英文冒号连接：

```text
tabler:home
│      └─ 图标名称：home
└──────── 图标集前缀：tabler（Tabler Icons）
```

后台项目常用名称包括 `tabler:layout-dashboard`、`tabler:user`、`tabler:settings`、`tabler:search`、`tabler:edit` 和 `tabler:trash`。

#### 第二步：直接使用

将复制的名称传给 `icon`。当名称包含 `:` 时，`source="auto"` 会自动识别为 Iconify 图标，因此通常不用手动设置 `source`：

```vue
<s-icon icon="tabler:home" />
```

第一次显示某个在线图标时，浏览器会从 Iconify API 获取图标数据并缓存。组件库只加载页面实际使用的图标，不会把整个图标库打包进项目。

:::demo 展示默认推荐的 Tabler 图标、显式指定来源、语义颜色、属性透传、品牌图标和离线注册。基础写法：`<s-icon icon="tabler:home"></s-icon>`。属性：`icon` 类型 `SIconValue`，默认值 `''`，Iconify 字符串格式为 `图标集前缀:图标名称`；`source` 可选 `auto / element-plus / iconify / svg / url`，默认值 `auto`；`type` 可选 `default / primary / success / warning / danger / info`，默认值未设置；`color` 支持语义色（如 warning）或 CSS 颜色，默认值未设置；`size` 类型 `string / number`，默认值 `16px`；`attrs` 类型 `object`，默认值 `{}`。
icon/iconify
:::

#### 修改大小、颜色和提示文字

Iconify 图标与普通 `s-icon` 使用相同的 `size`、`color`、`type`、`variant` 和 tooltip 属性：

```vue
<s-icon icon="tabler:home" size="24" />
<s-icon icon="tabler:circle-check" type="success" size="28" />
<s-icon icon="tabler:alert-triangle" type="warning" variant="light" size="24" />
<s-icon icon="tabler:search" color="#165dff" content="搜索" placement="top" />
```

大部分线性、单色图标使用 `currentColor`，可以通过 `color` 或 `type` 改色。`logos:vue` 这类品牌图标自身包含多种颜色，通常不会跟随 `color` 改变。

#### 什么时候需要 source="iconify"

默认的 `source="auto"` 已经能识别 `tabler:home` 这类带冒号的名称。只有希望明确限定图标来源，或者自定义名称无法被自动识别时，才需要显式设置：

```vue
<s-icon icon="tabler:search" source="iconify" />
```

`source` 的全部可选值为 `auto / element-plus / iconify / svg / url`，默认值为 `auto`。

#### 透传 Iconify 专属属性

通过 `attrs` 可以把属性直接传给当前图标节点。例如 Iconify 图标可以翻转或监听加载完成：

```vue
<script setup lang="ts">
const handleLoad = () => {
  console.log('图标加载完成')
}
</script>

<template>
  <s-icon
    icon="tabler:login"
    :attrs="{
      flip: 'horizontal',
      onLoad: handleLoad,
    }"
  />
</template>
```

#### 内网或离线项目

在线模式需要浏览器能够访问 Iconify API。如果项目运行在内网、离线环境，或者不希望运行时发送图标请求，可以提前注册图标数据。

注册单个图标时，从 `sybz-components` 导入 `addIconifyIcon`：

```ts
import { addIconifyIcon } from 'sybz-components'

addIconifyIcon('project:rocket', {
  width: 24,
  height: 24,
  body: '<path fill="currentColor" d="这里填写图标的 SVG path" />',
})
```

注册后使用方式与在线图标完全相同：

```vue
<s-icon icon="project:rocket" />
```

需要一次注册多个图标时，可以使用 `addIconifyCollection`：

```ts
import { addIconifyCollection } from 'sybz-components'

addIconifyCollection({
  prefix: 'project',
  width: 24,
  height: 24,
  icons: {
    home: {
      body: '<path fill="currentColor" d="这里填写 home 图标路径" />',
    },
    user: {
      body: '<path fill="currentColor" d="这里填写 user 图标路径" />',
    },
  },
})
```

之后分别通过 `project:home` 和 `project:user` 使用。建议在应用入口文件中统一注册，确保页面渲染前图标数据已经可用。

#### 常见问题

- 图标不显示：先检查名称是否包含英文冒号，并确认图标名称在 Iconify 网站中存在。
- 本地开发能显示、内网不能显示：通常是内网无法访问 Iconify API，应改用离线注册。
- 设置 `color` 没有效果：图标可能是 `logos:*` 这类自带颜色的品牌图标。
- 想使用普通 Element Plus 图标：直接写 `<s-icon icon="delete" />`，名称不含冒号时，`source="auto"` 会按 Element Plus 图标处理。

### 插槽

:::demo 展示插槽内容定制。基础写法：`<s-icon></s-icon>`。插槽：按示例中的插槽名定制内容。
icon/slot
:::

### 旋转角度（rotate 默认值：''）

:::demo 展示图标旋转角度。基础写法：`<s-icon icon="arrow-up" :rotate="90"></s-icon>`。属性：`rotate` 类型 `string / number`，默认值 `''`；数字及数字字符串使用 `processWidth` 写法并按 `deg` 处理，也支持带 `deg / grad / rad / turn` 单位的角度字符串。
icon/rotate
:::

### 语义类型与背景样式（type 默认值：未设置，variant 默认值：plain）

:::demo 展示图标的语义颜色和背景样式。基础写法：`<s-icon icon="warning" type="warning" variant="light"></s-icon>`。属性：`type` 可选 `default / primary / success / warning / danger / info`，默认值未设置；`variant` 可选 `plain / light / solid`，默认值 `plain`；`color` 支持语义色（如 warning）或 CSS 颜色，默认值未设置，显式设置时优先于语义颜色；`type="default"` 配合 `variant="solid"` 时使用白色背景和默认边框。
icon/type
:::

### 所有图标

:::demo 展示图标按钮。基础写法：`<s-icon :icon="iconName" class="item"></s-icon>`。属性：`icon` 类型 `SIconValue`，默认值未设置。
icon/all
:::

### 鼠标指针（cursor 默认值：pointer）

:::demo 展示图标的鼠标指针样式。基础写法：`<s-icon icon="tabler:trash" cursor="pointer"></s-icon>`。属性：`cursor` 类型 `SIconCursor`，默认值 `pointer`，支持任意合法的 CSS `cursor` 值，常用值包括 `pointer / default / help / move / grab / grabbing / not-allowed / zoom-in / zoom-out`；`disabled` 可选值 `true / false`，默认值 `false`，禁用时始终使用 `not-allowed`。
icon/cursor
:::

### 背景圆角（borderRadius 默认值：8px）

:::demo 展示 `light / solid` 背景的圆角设置。基础写法：`<s-icon icon="tabler:trash" type="danger" variant="solid" border-radius="12"></s-icon>`。属性：`borderRadius` 类型 `string / number`，默认值 `8px`，数字和数字字符串自动补 `px`，也支持 `rem / em / %` 等 CSS 单位；`variant` 可选值 `plain / light / solid`，默认值 `plain`。成华和石景山主题默认使用各自的常规圆角 token，显式设置 `borderRadius` 时优先。
icon/borderRadius
:::

### 阴影和 Hover 动画（shadow 默认值：never，hoverAnimation 默认值：false）

:::demo 展示图标阴影和鼠标移入上浮动画。基础写法：`<s-icon icon="tabler:trash" shadow="hover" hover-animation></s-icon>`。属性：`shadow` 可选值 `always / never / hover`，默认值 `never`；`hoverAnimation` 可选值 `true / false`，默认值 `false`。两个属性可以单独使用，也可以组合使用；禁用状态下不会触发 Hover 效果。
icon/hoverShadow
:::

### 在线图片（source 默认值：auto）

:::demo `icon` 支持传入 `http://`、`https://` 和 `//` 开头的在线图片地址，`source="auto"` 会优先识别 URL，不会因为地址中包含 `:` 而误判为 Iconify 名称。基础写法：`<s-icon icon="https://api.iconify.design/mdi/home.svg" size="32"></s-icon>`。属性：`source` 可选值 `auto / element-plus / iconify / svg / url`，默认值 `auto`；`attrs` 类型 `object`，默认值 `{}`，用于向当前图标节点透传属性，图片可传 `alt / crossorigin / referrerpolicy`；也可以通过 `source="url"` 显式指定图片来源。
icon/url
:::

### 容器宽高（width / height 默认值：未设置，size 默认值：16px）

基础写法：`<s-icon icon="search" height="100%" />`。`width`、`height` 支持数字、数字字符串和 CSS 长度（如 `px / rem / em / % / calc()`），数字自动补 `px`。只设置一边时另一边保持相等；同时设置两边时分别生效。未设置宽高时保留原有尺寸行为，`size` 控制内部图案大小，图案在容器中居中。

:::demo 展示单边正方形、独立宽高和表单输入框等高布局。属性：`width / height` 类型 `string / number`，默认未设置；`size` 类型 `string / number`，默认 `16px`；`variant` 可选 `plain / light / solid`，默认 `plain`。
icon/dimensions
:::

`height="100%"` 相对直接父容器计算，需要父容器有可解析的高度。示例让表单字段容器具有 `40px` 高度，输入框和图标都设置 `height="100%"`，图标自动成为 `40 × 40` 的正方形。父容器仅由内容撑高时，不能仅凭 `100%` 自动跟随整个表单高度。显式宽高包含背景内边距和边框。

### 鼠标移入高亮（highlight 默认值：false）

:::demo 展示鼠标移入时的高亮效果。基础写法：`<s-icon icon="tabler:trash" highlight></s-icon>`。属性：`highlight` 可选值 `true / false`，默认值 `false`；开启后鼠标移入时图标线条高亮，默认色图标的线条变成主题主色，语义色图标保持自己的颜色并加深一档，背景色、圆角和尺寸都不变；`type` 可选 `default / primary / success / warning / danger / info`，默认值未设置；`variant` 可选 `plain / light / solid`，默认值 `plain`；`disabled` 可选值 `true / false`，默认值 `false`，禁用状态下不会高亮。
icon/highlight
:::

`highlight` 有两种高亮方式，保证警告色、错误色不会被换成主题色：

| 图标情况                                                      | 高亮表现                                                                  | 可覆盖的变量            |
| ------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------- |
| 默认色矢量图标（未设置 `type` 或 `type="default"`）           | 线条变成主题主色，类似把 `type` 从 `default` 换成 `primary`               | `--s-icon-hover-color`  |
| 已设置语义色（`primary / success / warning / danger / info`） | 保持自己的颜色，只做同色系加深，`warning` 还是警告色、`danger` 还是错误色 | `--s-icon-hover-filter` |
| 在线图片、Emoji（`color` 对它们无效）                         | 同色系加深                                                                | `--s-icon-hover-filter` |

`--s-icon-hover-color` 默认取主题主色：Element Plus 下是 `--el-color-primary`，成华、石景山、sybz 会替换为各自的品牌主色，鼓楼主题取 `--s-gl-primary`。`--s-icon-hover-filter` 默认是 `brightness(0.85)`，觉得加深不够明显可以改成 `brightness(0.75)` 或 `saturate(1.3) brightness(0.9)`：

```vue
<s-icon icon="tabler:trash" highlight style="--s-icon-hover-color: var(--el-color-danger)" />
<s-icon icon="tabler:bell" type="warning" highlight style="--s-icon-hover-filter: saturate(1.3) brightness(0.9)" />
```

两种方式都只改线条，所以 `highlight` 可以和 `hoverAnimation`、`shadow="hover"` 随意组合，三个 Hover 效果互不覆盖；禁用状态（`disabled`）下不会触发。

### 链接悬浮色（link 默认值：false）

`link` 可选 `true / false`，默认值 `false`；鼠标移入时采用与 `s-button link` 一致的主题和语义色，禁用时不生效。基础写法：`<s-icon icon="delete" link />`。

### 主题（theme 默认值：default）

切换主题查看不同类型和变体图标的颜色。基础用法：通过顶部选项切换主题。`theme` 可选值 `default / chenghua / shijingshan / sybz / gulou`，默认值 `default`。

:::demo
icon/theme
:::

### 属性

|           属性名           | 说明                                                                      | 类型            | 默认值    |
| :------------------------: | ------------------------------------------------------------------------- | --------------- | --------- |
|           `icon`           | 图标组件、名称或在线图片 URL                                              | SIconValue      | `''`      |
|          `color`           | 图标颜色；未设置时，`default + plain` 继承父元素的 `currentColor`         | string          | -         |
|           `size`           | 内部图案尺寸                                                              | string / number | `16px`    |
|          `width`           | 容器宽度；仅设置宽度时高度与宽度一致，数字自动补 `px`                     | string / number | 未设置    |
|          `height`          | 容器高度；仅设置高度时宽度与高度一致，支持 `100%`（父容器需有可解析高度） | string / number | 未设置    |
|       `borderRadius`       | 背景圆角，数字自动补 `px`，显式设置时覆盖主题圆角                         | string / number | `8px`     |
|          `cursor`          | 鼠标指针样式，支持任意合法的 CSS `cursor` 值                              | SIconCursor     | `pointer` |
|      `hoverAnimation`      | 鼠标移入时是否启用轻微上浮动画                                            | boolean         | `false`   |
|        `highlight`         | 鼠标移入高亮：默认色图标线条变主题色，语义色图标同色系加深                | boolean         | `false`   |
|           `link`           | 链接图标的鼠标移入配色，与 s-button link 一致                             | boolean         | `false`   |
|           `href`           | 图标链接地址                                                              | string          | `''`      |
|          `target`          | 链接打开方式，可选 `_self / _blank / _parent / _top`                      | string          | `_self`   |
|          `shadow`          | 阴影显示时机，可选 `always / never / hover`                               | string          | `never`   |
|          `rotate`          | 图标旋转角度，数字及数字字符串按 `deg` 处理                               | string / number | `''`      |
|         `disabled`         | 是否禁用，禁用后不会触发点击                                              | boolean         | `false`   |
|          `theme`           | 主题，可选 `default / chenghua / shijingshan / sybz`                      | string          | `default` |
|          `source`          | 图标来源，可选 `auto / element-plus / iconify / svg / url`                | string          | `auto`    |
|           `type`           | 语义类型，可选 `default / primary / success / warning / danger / info`    | string          | -         |
|         `variant`          | 视觉样式，可选 `plain / light / solid`                                    | string          | `plain`   |
|          `attrs`           | 透传给当前图标来源的内部节点，如图片的 `alt` 或 Iconify 的 `flip`         | object          | `{}`      |
| `dangerouslyUseHTMLString` | 是否将 tooltip 的 `content` 按 HTML 字符串渲染                            | boolean         | `true`    |

### 事件

| 事件名  | 说明           | 回调参数 |
| :-----: | -------------- | -------- |
| `click` | 点击图标时触发 | `event`  |

### 说明

- 组件底层使用 `el-icon`，tooltip 相关属性如 `content`、`placement`、`effect` 可直接透传。
- 在支持 Vue 模板类型提示的编辑器中，输入 `icon` 会提示 Element Plus 图标名；同时仍可传入 Vue 图标组件、小写、短横线、自定义 SVG 或 Iconify 名称。
- `source="auto"` 会先识别在线图片 URL，再按 `图标集前缀:图标名称` 格式识别 Iconify；完整用法见上方“Iconify 图标”和“在线图片”章节。

### 宽高布尔写法

`w` / `width` 裸写或传入 `true` 表示宽度 `100%`；`h` / `height` 裸写或传入 `true` 表示高度 `100%`。传入 `false` 表示不设置该尺寸；也可传数字或 CSS 长度。未传时沿用组件属性表中的默认值。百分比高度需要父容器有明确高度。
