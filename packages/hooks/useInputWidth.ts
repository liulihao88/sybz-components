import { computed } from 'vue'
import type { CSSProperties } from 'vue'
import { processWidth } from '@sybz-components/utils'

/** 固定输入区宽度，标题和快捷选项继续由外层布局管理。 */
export default function useInputWidth(value: () => string | number | undefined) {
  return computed<CSSProperties | undefined>(() => {
    const raw = value()
    if (raw === undefined || raw === '') return undefined
    return { width: processWidth(raw, true), flex: '0 0 auto' }
  })
}
