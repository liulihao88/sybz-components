import { afterEach, describe, expect, it, vi } from 'vitest'
import { writeClipboardText } from '../clipboard'

afterEach(() => {
  vi.unstubAllGlobals()
  Reflect.deleteProperty(document, 'execCommand')
  document.body.innerHTML = ''
})

describe('clipboard fallback', () => {
  it('uses the modern Clipboard API when available', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const legacy = vi.fn().mockReturnValue(true)
    document.execCommand = legacy

    expect(await writeClipboardText('示例')).toBe(true)
    expect(writeText).toHaveBeenCalledWith('示例')
    expect(legacy).not.toHaveBeenCalled()
  })

  it('falls back to execCommand and restores focus when Clipboard API rejects', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } })
    const legacy = vi.fn().mockReturnValue(true)
    document.execCommand = legacy
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()

    expect(await writeClipboardText('旧版复制')).toBe(true)
    expect(legacy).toHaveBeenCalledWith('copy')
    expect(document.querySelector('textarea')).toBeNull()
    expect(document.activeElement).toBe(input)
  })

  it('returns false when the fallback fails', async () => {
    vi.stubGlobal('navigator', {})
    document.execCommand = vi.fn().mockReturnValue(false)
    expect(await writeClipboardText('失败')).toBe(false)
  })
})
