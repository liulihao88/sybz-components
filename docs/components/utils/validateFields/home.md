# validateFields多字段校验

## Hidden Title {.md-hidden}

<DocBasicUsage code='await validateFields([nameRef, cityRef])' />

### 基础用法

:::demo
utils/validateFields/base
:::

### 提示配置（message 默认自动文案；showMessage 默认 true）

:::demo
utils/validateFields/other
:::

### 说明

单独使用的 `s-input`、`s-select` 等控件各自声明 `rules`，`validateFields` 收集它们的 `ref` 后并发调用 `validate()`，一次拿到整体结果，不用自己写 `Promise.all`。字段错误仍由控件展示，失败时只额外提示一次。

也可以不手动收集 `ref`，用 `s-field-group` 包住字段后直接调用 `groupRef.validate()`，详见 [FieldGroup 字段分组](/components/fieldGroup/home.md)。与 `s-form` 一致，分组的 `validate()` 在校验失败时会 reject；`validateFields` 则统一 resolve 布尔值，不会 reject。

### 调用形式

```ts
await validateFields([nameRef, cityRef])
await validateFields([nameRef, cityRef], options)
```

### 参数说明

| 参数      | 类型                                  | 必填 | 默认值 | 说明                                                                      |
| --------- | ------------------------------------- | ---- | ------ | ------------------------------------------------------------------------- |
| `fields`  | `Array<Ref \| 组件实例 \| undefined>` | 是   | -      | 表单控件实例或其 `ref` 组成的数组；空值、没有 `validate()` 的项会被跳过。 |
| `options` | `ValidateFieldsOptions`               | 否   | `{}`   | 校验失败时的提示配置。                                                    |

`ValidateFieldsOptions` 字段：

| 字段          | 类型      | 默认值 | 说明                                     |
| ------------- | --------- | ------ | ---------------------------------------- |
| `message`     | `string`  | 自动   | 自定义提示文案；传空字符串可关闭该提示。 |
| `showMessage` | `boolean` | `true` | 是否通过 `$toast` 显示错误提示。         |

### 返回值

返回 `Promise<boolean>`：所有字段都通过时 resolve `true`，任一字段失败时 resolve `false`（不会 reject）。

### 注意事项

`validateFields` 只负责汇总结果和提示，不会重置任何字段。需要清空错误态时，仍调用各控件暴露的 `clearValidate()`，或直接使用 `s-form` 的 `clearValidate()`。

:::utils-source validateFields
:::
