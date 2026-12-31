# inputNumber数字输入框组件

[Element Plus 数字输入框组件文档](https://element-plus.org/zh-CN/component/input-number.html)

::: tip 常用属性

- `precision`: 精度
- `prefix`: 插槽前缀
- `suffix`: 插槽后缀
- `value-on-clear`: 输入框被清空时显示的值，支持 `number` / `null` / `min` / `max`。
- `controls-position`: 控制按钮位置，`s-input-number` 默认值为 `right`。
- `step-strictly`: 严格步进，设置为 `true` 后只能输入步进倍数。

:::

右侧增减按钮和 `quickOptions` 均支持长按连续操作；右侧按钮长按 300ms 后按 50ms 间隔连续步进；quickOptions 不响应方向键切换，也不显示键盘焦点框。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-input-number v-model="value" :min="0" :max="10" />' />

## 属性事件插槽简介

<ApiIntro />

:::test-demo **测试示例**：右侧增减按钮长按 300ms / 50ms 连续步进，quickOptions 支持长按连续触发且不响应方向键切换、不显示键盘焦点框。
inputNumber/local
:::

### 基础用法

:::demo 展示基础用法。基础写法：`<s-input-number v-model="value" :min="0" :max="10" />`。
inputNumber/base
:::

### other

::: other
inputNumber/other
:::

### 主题（theme 默认值：default）

:::demo
inputNumber/theme
:::

### 高度和宽度

:::demo 展示高度配置。基础写法：`<s-input-number v-model="count" title="数量" width="220" height="40" :min="0" />`。属性：`height` 类型 `string / number`，默认值 `''`。
inputNumber/height
:::

### 尺寸

:::demo 展示尺寸配置。基础写法：`<s-input-number v-model="smallCount" title="小尺寸" size="small" :min="0" />`。属性：`size` 可选 `'' / small / default / large`，默认值 `''`。
inputNumber/size
:::

### usually常用

:::demo 展示usually常用配置。基础写法：`<s-input-number v-model="smallCount" title="宽度" width="200" />`。属性：`title` 类型 `string`，默认值 `''`；`width` 类型 `string / number`，默认值 `''`。
inputNumber/usually
:::

### 属性

|           属性名           | 说明                                                                                                                             | 类型                                 | 默认值                          |
| :------------------------: | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------- |
|        `inputWidth`        | 输入区宽度，不包含标题、说明和快捷选项；width 仍控制整体                                                                         | string / number                      | 自适应                          |
|        `modelValue`        | 绑定值                                                                                                                           | any                                  | -                               |
|           `loop`           | 到达 min / max 后点击控制按钮或按上下方向键时循环，显式传值优先                                                                  | boolean                              | 同时设置 min 和 max 时为 `true` |
|          `title`           | 左侧标题前缀文案                                                                                                                 | string                               | `''`                            |
|         `topTitle`         | 嵌在输入框上边框的标题，模板中写作 `top-title`                                                                                   | string                               | `''`                            |
|      `compTitleStyle`      | 标题前缀组件样式                                                                                                                 | object                               | `{}`                            |
|         `content`          | 鼠标移入右侧说明图标时显示的提示内容                                                                                             | string                               | `''`                            |
|       `contentAttrs`       | 说明提示的图标和 tooltip 配置，形如 `{ iconAttrs, tooltipAttrs }`                                                                | object                               | `{}`                            |
| `dangerouslyUseHTMLString` | 是否将说明提示的 `content` 按白名单 HTML 字符串渲染，`false` 时按纯文本                                                          | boolean                              | `true`                          |
|          `width`           | 组件总宽度；移动端未指定时默认 100%                                                                                              | string / number                      | `''`                            |
|          `height`          | 组件总高度                                                                                                                       | string / number                      | `''`                            |
|           `size`           | 输入框尺寸                                                                                                                       | `''` / `large` / `default` / `small` | `''`                            |
|       `quickOptions`       | 快速填充的候选值，支持基础值或 `{ label, value, disabled, icon, iconAttrs }`；支持长按连续触发，禁用方向键切换，不显示键盘焦点框 | array                                | `[]`                            |
|      `quickPosition`       | 快速填充组位置，`left` / `right` / `top` / `bottom`                                                                              | string                               | `left`                          |
|        `quickAttrs`        | 透传给快速填充按钮组；itemAttrs 覆盖全局 quickFill.itemAttrs，clearable 默认 true                                                | object                               | `{}`                            |
|    `controls-position`     | 控制按钮位置                                                                                                                     | `''` / `right`                       | `right`                         |
|         `subAttrs`         | 外层容器额外属性                                                                                                                 | object                               | `{}`                            |
|          `rules`           | 校验规则，写法同 s-form；`required: true` 显示星号，`trigger: []` 只手动校验                                                     | array / object                       | `[]`                            |
|        `errorMode`         | 错误显示方式；`toast` 用顶部 `$toast`，只在手动校验时提示                                                                        | `'inline' / 'toast'`                 | `'inline'`                      |

### 事件

| 事件名         | 说明                 | 参数                     |
| -------------- | -------------------- | ------------------------ |
| `quick-select` | 点击快速填充值时触发 | `(value, option, index)` |

### 插槽

|     插槽名      | 说明           |
| :-------------: | -------------- |
|    `prefix`     | 输入框前缀内容 |
|    `suffix`     | 输入框后缀内容 |
| `decrease-icon` | 减少按钮图标   |
| `increase-icon` | 增加按钮图标   |

### 方法

| 方法名          | 说明                                                                                       | 参数 |
| --------------- | ------------------------------------------------------------------------------------------ | ---- |
| `validate`      | 触发必填校验并返回是否通过；toast 模式失败时弹顶部提示，传 `{ showMessage: false }` 可静默 | -    |
| `clearValidate` | 清除错误态和错误文案                                                                       | -    |
