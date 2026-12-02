# copy 复制文本

## Hidden Title {.md-hidden}

<DocBasicUsage code="await copy('要复制的文本')" />

### 基础用法

```ts
import { copy } from '@sybz-components/utils'

const copied = await copy('要复制的文本')
await copy('静默复制', { hideToast: true })
```

优先使用 `navigator.clipboard.writeText`，失败时回退到 `document.execCommand('copy')`。返回 `Promise<boolean>`；成功后默认弹出提示，传 `hideToast: true` 可关闭提示。仅在浏览器环境中可用。

:::utils-source copy
:::
