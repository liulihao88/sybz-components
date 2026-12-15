# confirm 二次确认框

## Hidden Title {.md-hidden}

<DocBasicUsage code="await confirm('确定删除当前记录吗？')" />

### 基础用法

:::demo
utils/confirm/base
:::

### sybz主题

#### sybz主题示例

:::demo
utils/confirm/sybz/base
:::

### 石景山主题

#### shijingshan主题示例

:::demo
utils/confirm/shijingshan/base
:::

### 在弹框中使用

:::demo
utils/confirm/dialog
:::

### 测试

:::demo
utils/confirm/test
:::

### 说明

`confirm` 用于在执行删除、提交、关闭等危险或重要操作前发起二次确认。它基于 Element Plus `ElMessageBox.confirm` 封装，默认补齐标题、按钮文案、按钮样式，并额外处理嵌套弹窗中的挂载节点和 Vue `appContext`。

默认可拖动确认框。鼠标在标题文字上时可选中复制；标题文字以外的标题栏区域可拖动确认框。

应用入口可通过 `configureUtils({ theme: 'shijingshan' })` 设置全局默认主题。单次调用的 `theme` 会覆盖全局配置。

正文默认支持 HTML 和已注册的组件标签，例如 `confirm('确定删除 <s-tag type="danger">当前记录</s-tag> 吗？')`；设置 `dangerouslyUseHTMLString: false` 按纯文本显示，组件事件通过 `handlers` 映射回调。

默认使用白色标题栏，无上下分隔线；传 `headerGradient: true` 恢复主题色渐变标题栏。标题中的组件保留自身样式。

### 调用形式

```ts
confirm(message)
confirm(message, options)
confirm(message, options, appContext)
confirm(options)
confirm(options, appContext)
```

### 参数说明

| 参数         | 类型                             | 必填 | 默认值 | 说明                                                                                                |
| ------------ | -------------------------------- | ---- | ------ | --------------------------------------------------------------------------------------------------- |
| `message`    | `string \| VNode \| () => VNode` | 否   | -      | 确认框内容。对象式调用时可通过 `options.message` 传入。                                             |
| `options`    | `ConfirmOptions`                 | 否   | `{}`   | Element Plus `ElMessageBoxOptions` 配置，并额外支持 `variant`、`target`、`appendTo`、`appContext`。 |
| `appContext` | `AppContext \| null`             | 否   | `null` | Vue 应用上下文。多应用或需要渲染组件内容时可手动传入。                                              |

`ConfirmOptions` 常用字段：

| 字段                       | 类型                                       | 默认值               | 说明                                                                                                    |
| -------------------------- | ------------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| `title`                    | `string`                                   | `'提示'`             | 确认框标题。                                                                                            |
| `theme`                    | `'default' \| 'chenghua' \| 'shijingshan'` | 全局主题或 `default` | 确认框主题，设置为 `'chenghua'` 或 `'shijingshan'` 时使用对应主题样式。                                 |
| `variant`                  | `'default' \| 'delete' \| 'warning'`       | `default`            | 语义样式；无须设置主题，也会同步容器、标题栏、正文和操作按钮样式。                                      |
| `target`                   | `string \| number`                         | -                    | `delete` 场景的操作目标；message 为空时自动生成标准删除提示。                                           |
| `showCancelButton`         | `boolean`                                  | `true`               | 是否显示取消按钮。                                                                                      |
| `showClose`                | `boolean`                                  | Element Plus 默认值  | 是否显示右上角关闭按钮。                                                                                |
| `closeOnClickModal`        | `boolean`                                  | Element Plus 默认值  | 是否允许点击遮罩关闭。                                                                                  |
| `closeOnPressEscape`       | `boolean`                                  | Element Plus 默认值  | 是否允许按 `Esc` 关闭。                                                                                 |
| `cancelButtonText`         | `string`                                   | `'取消'`             | 取消按钮文案。                                                                                          |
| `confirmButtonText`        | `string`                                   | `'确定'`             | 确认按钮文案。                                                                                          |
| `confirmButtonClass`       | `string`                                   | -                    | 确认按钮 class，可配合成华主题颜色类使用。                                                              |
| `cancelButtonClass`        | `string`                                   | -                    | 取消按钮 class，可配合成华主题颜色类使用。                                                              |
| `dangerouslyUseHTMLString` | `boolean`                                  | `true`               | 是否把传入的字符串内容按 HTML 渲染；设为 `false` 时按纯文本输出。自动生成的删除目标提示会保留内部标记。 |
| `appendTo`                 | `string \| HTMLElement \| null`            | 自动识别当前弹窗     | 指定 MessageBox 挂载节点。传普通字符串时会优先按 `id` 查询。                                            |
| `appContext`               | `AppContext \| null`                       | 自动解析             | 手动指定 Vue 应用上下文。优先级高于第三个参数。                                                         |

### 返回值

返回 `ElMessageBox.confirm` 的 `Promise`。用户点击确认时 resolve；点击取消或关闭时 reject。

### 公共语义解析

`confirm()`、`s-dialog` 和 `s-popconfirm` 内部统一使用 `resolveConfirmSemantic()`。业务需要在自定义确认界面中复用相同规则时，也可以直接调用：

```ts
import { resolveConfirmSemantic } from '@sybz-components/utils'

const semantic = resolveConfirmSemantic({
  variant: 'delete',
  target: '机器之心公众号',
  theme: 'shijingshan',
})
```

返回结果包含 `title`、`confirmButtonText`、`confirmButtonType`、`defaultMessage`、`classNames` 和目标状态。显式传入的标题及确认按钮配置优先于语义默认值。

### 常用场景

```ts
await confirm('确定删除当前记录吗？')

await confirm({
  variant: 'delete',
  target: '机器之心公众号',
  theme: 'shijingshan',
})

await confirm('该操作可能影响现有数据，请确认后继续。', {
  variant: 'warning',
  theme: 'shijingshan',
})

await confirm('确认提交？', {
  confirmButtonText: '提交',
  cancelButtonText: '再想想',
})

await confirm('只提示确认按钮', {
  showCancelButton: false,
})

await confirm('当前内容存在未保存修改，建议返回检查后再离开。', {
  title: '离开提醒',
  theme: 'chenghua',
  showConfirmButton: false,
  cancelButtonText: '返回检查',
})

await confirm(
  '确定删除文件 <span class="s-confirm-file-name">成华AI服务申请表.xlsx</span> 吗？<br />删除后无法恢复。',
  {
    title: '删除确认',
    theme: 'chenghua',
    confirmButtonText: '确认删除',
    cancelButtonText: '再想想',
  },
)

await confirm('当前申请已提交，请等待平台审核。', {
  title: '提交成功',
  theme: 'chenghua',
  showCancelButton: false,
  confirmButtonText: '知道了',
})

await confirm('该操作需要通过底部按钮明确选择。', {
  title: '隐藏关闭按钮',
  theme: 'chenghua',
  showClose: false,
  closeOnClickModal: false,
  closeOnPressEscape: false,
  confirmButtonText: '继续处理',
  cancelButtonText: '暂不处理',
})

await confirm('请选择当前审批结果。', {
  title: '审批处理',
  theme: 'chenghua',
  confirmButtonText: '同意',
  cancelButtonText: '驳回',
  confirmButtonClass: 's-confirm-success-button',
  cancelButtonClass: 's-confirm-warning-button',
})

await confirm('第一行<br><span class="cl-blue">重点内容</span>')
```

### 注意事项

`confirm` 依赖 Element Plus 的 `ElMessageBox`，需要在浏览器端使用。传入的消息默认按 HTML 渲染（`dangerouslyUseHTMLString` 默认 `true`）；需要纯文本时显式设置 `dangerouslyUseHTMLString: false`。请只传可信内容。由 `variant: 'delete'` 与 `target` 自动生成的提示保留内部标记。嵌套 `s-dialog` 或 `el-dialog` 中使用时，如果默认挂载位置不符合预期，可以显式传 `appendTo`。

:::utils-source confirm
:::
