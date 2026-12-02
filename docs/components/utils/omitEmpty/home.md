# omitEmpty 过滤空字段

## Hidden Title {.md-hidden}

<DocBasicUsage code="omitEmpty({ name: '', age: 0, note: null })" />

### 基础用法

```ts
import { omitEmpty } from '@sybz-components/utils'

const payload = omitEmpty({ name: '', age: 0, enabled: false, note: null })
// { age: 0, enabled: false }
```

只过滤对象第一层值为 `null`、`undefined` 或 `''` 的字段，返回新对象；`0`、`false`、空白字符串、空数组和空对象会保留。

:::utils-source omitEmpty
:::
