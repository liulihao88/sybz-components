/**
 * 复制文本到剪贴板。优先使用 Clipboard API，失败时回退到 execCommand。
 * 复制成功返回 true；浏览器不支持或复制失败返回 false，不自动弹提示。
 */
export async function writeClipboardText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // 权限或安全上下文不允许时，尝试传统复制方式。
    }
  }

  return copyWithExecCommand(text)
}

/** 同步复制的兼容路径，供旧版 copy 和新方法的回退逻辑共用。 */
export function copyWithExecCommand(text: string): boolean {
  if (typeof document === 'undefined' || !document.body || typeof document.execCommand !== 'function') return false
  const activeElement = document.activeElement
  const selection = document.getSelection()
  const savedRanges = selection
    ? Array.from({ length: selection.rangeCount }, (_, index) => selection.getRangeAt(index))
    : []
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.readOnly = true
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)

  try {
    textarea.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    textarea.remove()
    if (activeElement instanceof HTMLElement) activeElement.focus()
    if (selection && savedRanges.length) {
      selection.removeAllRanges()
      savedRanges.forEach((range) => selection.addRange(range))
    }
  }
}
