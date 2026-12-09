import type { ObjectDirective } from 'vue'
import { copy, $toast } from '@sybz-components/utils'

type CopyValue = boolean | string | undefined
interface CopyState {
  value: CopyValue
  icon: HTMLButtonElement
  show: () => void
  hide: () => void
  cleanup: () => void
}
const states = new WeakMap<HTMLElement, CopyState>()

/** 复制入口独立挂载，兼容按钮、链接及裁切文字，避免嵌套交互元素。 */
export const hoverCopy: ObjectDirective<HTMLElement, CopyValue> = {
  mounted(el, binding) {
    const icon = document.createElement('button')
    icon.type = 'button'
    icon.title = '复制'
    icon.setAttribute('aria-label', '复制')
    icon.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4"/></svg>'
    icon.style.cssText =
      'position:fixed;z-index:3000;display:none;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:1px solid var(--el-border-color,#dcdfe6);border-radius:4px;background:var(--el-bg-color,#fff);color:var(--el-color-primary,#409eff);cursor:pointer;box-shadow:0 1px 4px #0002;'
    let timer: ReturnType<typeof setTimeout> | undefined
    const position = () => {
      const rect = el.getBoundingClientRect()
      icon.style.left = `${Math.max(0, Math.min(window.innerWidth - 22, rect.right - 14))}px`
      icon.style.top = `${Math.max(0, rect.top - 8)}px`
    }
    const show = () => {
      clearTimeout(timer)
      if (state.value === false || state.value === undefined) return
      position()
      icon.style.display = 'inline-flex'
    }
    const hide = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        icon.style.display = 'none'
      }, 150)
    }
    const click = async (event: MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
      const value = typeof state.value === 'string' ? state.value : el.innerText || el.textContent || ''
      const success = await copy(value, { hideToast: true })
      if (success) {
        const escaped = value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        $toast(`<s-tag>${escaped}</s-tag> 复制成功`, { dangerouslyUseHTMLString: true })
      } else {
        $toast('复制失败', 'e')
      }
    }
    const state: CopyState = {
      value: binding.value,
      icon,
      show,
      hide,
      cleanup: () => {
        clearTimeout(timer)
        el.removeEventListener('mouseenter', show)
        el.removeEventListener('mouseleave', hide)
        el.removeEventListener('focusin', show)
        el.removeEventListener('focusout', hide)
        window.removeEventListener('scroll', hide, true)
        window.removeEventListener('resize', hide)
        icon.remove()
      },
    }
    states.set(el, state)
    el.addEventListener('mouseenter', show)
    el.addEventListener('mouseleave', hide)
    el.addEventListener('focusin', show)
    el.addEventListener('focusout', hide)
    icon.addEventListener('mouseenter', show)
    icon.addEventListener('mouseleave', hide)
    icon.addEventListener('focus', show)
    icon.addEventListener('blur', hide)
    icon.addEventListener('click', click)
    window.addEventListener('scroll', hide, true)
    window.addEventListener('resize', hide)
    document.body.appendChild(icon)
  },
  updated(el, binding) {
    const state = states.get(el)
    if (!state) return
    state.value = binding.value
    if (binding.value === false || binding.value === undefined) state.icon.style.display = 'none'
  },
  unmounted(el) {
    states.get(el)?.cleanup()
    states.delete(el)
  },
}
