import { hoverCopy } from './hover'
import { useEventListener } from '@vueuse/core'
import { copy as copyText, $toast } from '@sybz-components/utils'
import type { Directive, DirectiveBinding } from 'vue'

type CopyValue =
  | boolean
  | undefined
  | string
  | {
      value: string
      hideToast?: boolean
    }

export interface CopyEl extends HTMLElement {
  copyValue: string
  copyHideToast: boolean
}

type CopyOptions = {
  value: string
  hideToast: boolean
}

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function getCopyOptions(binding: DirectiveBinding<CopyValue>): CopyOptions {
  const bindingValue = binding.value
  if (typeof bindingValue === 'object' && bindingValue !== null) {
    return {
      value: bindingValue.value,
      hideToast: Boolean(binding.modifiers.hideToast || bindingValue.hideToast),
    }
  }

  return {
    value: typeof bindingValue === 'string' ? bindingValue : '',
    hideToast: Boolean(binding.modifiers.hideToast),
  }
}

function setCopyOptions(el: CopyEl, binding: DirectiveBinding<CopyValue>) {
  const { value, hideToast } = getCopyOptions(binding)

  el.copyValue = value
  el.copyHideToast = hideToast
}

/** 文本复制指令（默认双击复制） */
const copy: Directive = {
  mounted(el: CopyEl, binding: DirectiveBinding<CopyValue>, vnode, previousVNode) {
    if (binding.modifiers.hover) {
      hoverCopy.mounted?.(el, binding as any, vnode, previousVNode)
      return
    }
    const { value } = getCopyOptions(binding)
    if (value) {
      setCopyOptions(el, binding)
      const arg = binding.arg ?? 'dblclick'
      // Register using addEventListener on mounted, and removeEventListener automatically on unmounted
      useEventListener(el, arg, async () => {
        const success = await copyText(el.copyValue, { hideToast: true })
        if (el.copyHideToast) {
          return
        }

        success
          ? $toast(`<s-tag type="primary" mr="2">${el.copyValue}</s-tag> 复制成功`, {
              dangerouslyUseHTMLString: true,
            })
          : $toast.error(`<s-tag type="danger" mr="2">${el.copyValue}</s-tag> 复制失败`, {
              dangerouslyUseHTMLString: true,
            })
      })
    } else {
      throw new Error('[Directive: copy]: need value! Like v-copy="modelValue"')
    }
  },
  updated(el: CopyEl, binding: DirectiveBinding<CopyValue>, vnode, previousVNode) {
    if (binding.modifiers.hover) {
      hoverCopy.updated?.(el, binding as any, vnode, previousVNode)
      return
    }
    setCopyOptions(el, binding)
  },
  unmounted(el, binding, vnode, previousVNode) {
    if (binding.modifiers.hover) hoverCopy.unmounted?.(el, binding as any, vnode, previousVNode)
  },
}

export default copy
