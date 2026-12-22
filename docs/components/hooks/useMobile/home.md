# useMobile 移动端状态

## Hidden Title {.md-hidden}

<DocBasicUsage code='const { isMobile } = useMobile()' />

### 基础用法

:::demo 读取全局移动端状态，可通过 `s-config-provider` 的 `device` 切换 `pc / auto / mobile`。基础写法：`const { isMobile } = useMobile()`。`device` 默认 `pc`，只有 `auto` 才按 `(max-width: 768px)` 视口自动判断。
hooks/useMobile/base
:::

### 说明

`useMobile` 读取当前子树的移动端适配状态，组件内部和业务组件都可以用它做响应式处理。优先使用 `s-config-provider` 上的 `device` 或 `app.use(SybzComponents, { device })` 配置；未配置时默认 `pc`，不会随视口自动切换，只有 `auto` 才按 `(max-width: 768px)` 自动判断并响应视口变化。

### 调用形式

```ts
const { isMobile } = useMobile()
```

### 返回值

| 名称       | 类型                   | 说明                                            |
| ---------- | ---------------------- | ----------------------------------------------- |
| `isMobile` | `ComputedRef<boolean>` | 当前是否为移动端；按 `device` 解析，默认 `pc`。 |

### 相关配置

```ts
app.use(SybzComponents, {
  device: 'mobile',
})
```

```vue
<s-config-provider device="mobile">
  <s-input v-model="value" />
</s-config-provider>
```
