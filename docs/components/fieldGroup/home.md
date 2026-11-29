# FieldGroup 字段分组

`s-field-group` 把多个独立使用的字段控件包在一起，用组件的 `ref` 一次校验、清除组内所有字段，校验逻辑与 `s-form` 一致。

## Hidden Title {.md-hidden}

<DocBasicUsage code='<s-field-group ref="groupRef"><s-input v-model="name" :rules="rules" /></s-field-group>' />

## 属性事件插槽简介

<ApiIntro />

### 基础用法

:::demo 基础写法：`<s-field-group ref="groupRef">...</s-field-group>`，`validate()` 校验组内全部字段，失败时 reject 错误状态对象。
fieldGroup/base
:::

### API

| 属性名        | 说明                                                             | 类型      | 默认值  |
| :------------ | :--------------------------------------------------------------- | :-------- | :------ |
| `message`     | 校验失败时的提示文案；不传时按失败类型自动选择，传空字符串可关闭 | `string`  | 自动    |
| `detail`      | 是否在提示文案后追加失败字段标题                                 | `boolean` | `false` |
| `showMessage` | 校验失败时是否通过 `$toast` 显示错误提示                         | `boolean` | `true`  |

### 方法

| 方法名          | 说明                                                                                       | 参数                                                                        |
| :-------------- | :----------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| `validate`      | 并发校验组内所有字段；通过时 resolve 校验状态，失败时 reject `{ 字段标题: [{ message }] }` | `(options?: { message?: string; detail?: boolean; showMessage?: boolean })` |
| `clearValidate` | 清除组内所有字段的错误态和错误文案                                                         | -                                                                           |

### 插槽

| 插槽名    | 说明               |
| :-------- | :----------------- |
| `default` | 独立使用的字段控件 |

### 说明

- `validate` 的 Promise 行为和提示规则与 `s-form` 一致：传 `message` 覆盖文案，`detail` 拼接失败字段标题，`showMessage: false` 只 reject 不弹提示。
- 只收集独立使用的字段；放在 `s-form` 内的字段仍由 `s-form` 校验。
- 字段注册到最近的 `s-field-group`，嵌套分组时外层分组会汇总内层分组的结果。
- 不渲染额外 DOM，只作为校验容器，不影响 `s-flex` 等父容器的布局。
