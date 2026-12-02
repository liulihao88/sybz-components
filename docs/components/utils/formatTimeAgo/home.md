# formatTimeAgo 相对时间

## Hidden Title {.md-hidden}

<DocBasicUsage code="formatTimeAgo(Date.now() - 5 * 60_000)" />

### 基础用法

```ts
import { formatTimeAgo } from '@sybz-components/utils'

formatTimeAgo(Date.now() - 30_000) // 刚刚
formatTimeAgo(Date.now() - 5 * 60_000) // 5分钟前
formatTimeAgo(Date.now() - 3 * 24 * 60 * 60_000) // 3天前
```

`time` 支持 `Date`、时间戳和日期字符串，与 `formatTime` 一致。第二个参数 `now` 可指定参照时间，默认当前时间；未来时间显示“后”，无效日期原样返回。月、年分别按 30 天、365 天计算。

:::utils-source formatTimeAgo
:::
