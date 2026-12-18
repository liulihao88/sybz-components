# 样式简写属性（Style Props）

`syz-components` 所有组件都内置了一套 **Mantine 风格的样式简写属性**（Style Props）。你可以把常见的 CSS 样式直接写成组件的 prop，不必再写 `:style` 或单独套一层 `class`。

这套属性由全局 mixin 统一声明，**所有组件都自动支持**，组件内部已接好解析逻辑，业务代码直接传值即可。

## 快速上手

```vue
<template>
  <!-- 外边距 12px、内边距 16px、浅蓝背景、蓝字 -->
  <s-flex gap="small" m="12" p="16" bg="#f0f6ff" c="#1d4ed8">内容</s-flex>

  <!-- 主题语义色：随 theme 切换 primary 等色值 -->
  <s-flex c="primary">主题主色文字</s-flex>
  <s-flex c="danger">主题危险色文字</s-flex>

  <!-- 按钮：水平内边距 100px、水平外边距 100px -->
  <s-button px="100" mx="100">按钮</s-button>

  <!-- 宽度 100% -->
  <s-button w>铺满父容器</s-button>

  <!-- 裸写内外边距时使用 small（8px） -->
  <s-button m px>四周外边距和左右内边距均为 8px</s-button>

  <!-- 标题：字重 400；裸写 bold 等同 fw -->
  <s-title title="标题" fw="400" />
  <s-title title="加粗标题" bold />
</template>
```

## 属性一览

### 内边距与外边距

| 简写 | 对应 CSS                       | 简写 | 对应 CSS                         |
| :--: | :----------------------------- | :--: | :------------------------------- |
| `m`  | `margin`                       | `p`  | `padding`                        |
| `mt` | `margin-top`                   | `pt` | `padding-top`                    |
| `mb` | `margin-bottom`                | `pb` | `padding-bottom`                 |
| `ml` | `margin-left`                  | `pl` | `padding-left`                   |
| `mr` | `margin-right`                 | `pr` | `padding-right`                  |
| `mx` | `margin-left` + `margin-right` | `px` | `padding-left` + `padding-right` |
| `my` | `margin-top` + `margin-bottom` | `py` | `padding-top` + `padding-bottom` |

### 字体与文本

|  简写  | 对应 CSS          | 说明                                          |
| :----: | :---------------- | :-------------------------------------------- |
|  `fs`  | `font-size`       | 数字补 `px`                                   |
|  `fw`  | `font-weight`     | 如 `400`、`700`、`bold`；`fw` 裸写等同 `bold` |
| `bold` | `font-weight`     | `fw` 的别名；裸写等同 `bold`                  |
|  `lh`  | `line-height`     | 数字保持无单位（如 `1.5`），字符串原样        |
|  `ta`  | `text-align`      | `left / center / right`                       |
|  `tt`  | `text-transform`  | `uppercase / capitalize` 等                   |
|  `td`  | `text-decoration` | `underline` 等                                |
|  `ff`  | `font-family`     | 字体族                                        |
| `lts`  | `letter-spacing`  | 数字补 `px`                                   |

### 尺寸与定位

|  简写   | 对应 CSS    |   简写   | 对应 CSS     |
| :-----: | :---------- | :------: | :----------- |
|   `w`   | `width`     |   `h`    | `height`     |
| `minw`  | `min-width` |  `minh`  | `min-height` |
| `maxw`  | `max-width` |  `maxh`  | `max-height` |
|  `pos`  | `position`  |   `z`    | `z-index`    |
|  `top`  | `top`       | `bottom` | `bottom`     |
| `left`  | `left`      | `right`  | `right`      |
| `inset` | `inset`     |  `flex`  | `flex`       |

### 交互

| 属性     | 对应 CSS | 可选值                                                                                                   | 默认值 |
| -------- | -------- | -------------------------------------------------------------------------------------------------------- | ------ |
| `cursor` | `cursor` | `true`（`pointer`）、`false`（不设置），或 `auto / pointer / default / help / not-allowed` 等合法 CSS 值 | 不设置 |

例如 `<s-text cursor>可点击文字</s-text>`，所有接入 Style Props 的组件均可使用。组件自身声明同名属性时，以组件自身的语义和默认值为准。

### 背景与边框

|     简写      | 对应 CSS        | 说明                                                                                                                                                                                      |
| :-----------: | :-------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     `bg`      | `background`    | 颜色或完整背景值                                                                                                                                                                          |
| `color` / `c` | `color`         | `main / default / secondary / regular / disabled / placeholder / primary / success / warning / danger / error / info / white / black / blue / red / green / yellow` 或 CSS 颜色；`c` 优先 |
|   `opacity`   | `opacity`       | 如 `0.5`                                                                                                                                                                                  |
|     `bd`      | `border`        | 如 `1px solid red`                                                                                                                                                                        |
|     `bdt`     | `border-top`    | —                                                                                                                                                                                         |
|     `bdb`     | `border-bottom` | —                                                                                                                                                                                         |
|     `bdl`     | `border-left`   | —                                                                                                                                                                                         |
|     `bdr`     | `border-right`  | —                                                                                                                                                                                         |
|     `br`      | `border-radius` | 数字补 `px`；裸写等价于 `small`（8px）                                                                                                                                                    |

`color` / `c` 的 `primary / success / warning / danger / info` 是主题语义色（`error` 与 `danger` 同色），会跟随 `theme` 解析为对应主题的颜色；`blue / red` 等 CSS 颜色名保持原色。

## 尺寸 token

长度类属性（`m` / `p` / `w` / `h` / `fs` / `br` / `inset` 等）除了数字和 CSS 长度，还支持组件库统一的尺寸 token（与 `gap` / `size` 一致）：

|   token   | 对应值 |  token  | 对应值 |
| :-------: | :----- | :-----: | :----- |
|  `small`  | `8px`  | `large` | `24px` |
| `default` | `16px` |    —    | —      |

例如 `pl="small"` → `padding-left: 8px`，`m="default"` → `margin: 16px`，`br="large"` → `border-radius: 24px`。

## 裸写宽高

`w` / `width` 裸写表示 `width="100%"`，`h` / `height` 裸写表示 `height="100%"`；默认不设置。`:w="true"` 和 `:h="true"` 同样表示 100%，传入 `false` 表示不设置。显式长度仍可写成 `w="240"` 或 `height="50vh"`。百分比高度需要父容器具有明确高度。

内外边距属性 `m / mt / mb / ml / mr / mx / my / p / pt / pb / pl / pr / px / py` 可以裸写，等价于传入 `"small"`，默认不设置。例如 `<s-button m mx>` 会设置四周外边距 8px；`mx` 单独表示左右外边距，左侧单独设置用 `ml`。`:m="true"` 同样表示 8px，`:m="false"` 则不设置。可选值：裸写 / `true`（`small`，8px）、`false`（不设置）、`small`（8px）、`default`（16px）、`large`（24px）、数字或 CSS 长度。

圆角 `br` 同样可以裸写，等价于 `br="small"`（8px），`:br="true"` 相同，`:br="false"` 不设置。

## 取值规则

1. **长度类属性**（`m` / `p` / `w` / `h` / `fs` / `br` 等）：支持尺寸 token（`small` / `default` / `large`）、数字（自动补 `px`）或 CSS 长度字符串——`"10"` → `10px`、`"1rem"` 原样、`"50%"` 原样。
2. **关键词类属性**（`fw` / `ta` / `tt` / `td` / `ff` / `pos` / `bg` / `bd` 等）：原样透传。`color` / `c` 的文字层级名称（如 `main / default / secondary / disabled`）和语义色（`primary / success / warning / danger / error / info`）解析为当前主题 token；CSS 标准颜色名（如 `blue / red`）和其他 CSS 颜色原样透传。
3. **`lh`**（行高）：数字保持无单位（`1.5` 就是 `1.5`，不会变 `1.5px`），字符串原样。
4. **`inset`**：支持 token 和数字（补 `px`，四边同值），多值字符串（如 `"10px 20px"`）原样透传。

## 注意事项

- **无需每个组件单独配置**：样式简写由全局 mixin 统一声明，组件已内置解析与绑定，业务代码直接用。
- **同名 prop 优先组件自身**：少数组件自身已声明同名 prop（如 `s-flex` 的 `w` / `h` / `flex` / `gap`、`s-title` 的 `fs` 等），此时以组件自身语义为准，不会重复应用。
- **数字写法**：模板中直接写 `m="10"`（字符串）或 `:m="10"`（数字）都会得到 `10px`。

## 在 s-title 字符串里使用

`s-title` 的 `title` / `append` / `subTitle` 字符串可以直接写 `<s-text>`、`<s-tag>`，样式简写同样生效：

```vue
<s-text type="danger" c="yellow" fs="12">v1.0</s-text>
<s-tag type="danger" bg="#fee2e2">已发布</s-tag>

<s-title title="版本 <s-text c='blue'>v1.0</s-text>" append="<s-tag type='danger'>已发布</s-tag>" />
```

SafeHtml 会把字符串里的 `<s-text>`、`<s-tag>` 渲染成真实组件，属性按组件 prop 解析，`c / bg / fs / p / br` 等简写照常生效；原生 `<code>` / `<mark>` 也支持。手写的 `style` 会被丢弃，布尔属性可裸写，数字属性会自动转换。

## 类型支持

所有组件的 `.d.ts` 类型都已带上 `SybzStyleProps`，在 IDE 里写 `<s-flex m="10" fs="14px" bg="#fff" />` 会有完整的属性提示与类型校验。
