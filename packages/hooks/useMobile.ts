import { computed, inject, ref, unref, type ComputedRef, type MaybeRef } from 'vue'
import type { SybzDeviceMode } from '../types/component-props'

/** 全局设备配置的注入 key，取值为 pc / mobile / auto。 */
export const GLOBAL_COMPONENT_DEVICE_KEY = 'GLOBAL_COMPONENT_DEVICE'
/** device="auto" 时按该视口宽度自动识别移动端。 */
export const MOBILE_MEDIA_QUERY = '(max-width: 768px)'

type DeviceConfig = MaybeRef<SybzDeviceMode | undefined>

const viewportMobile = ref(false)
let mediaQuery: MediaQueryList | undefined

const ensureViewportMobile = () => {
  if (mediaQuery || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return

  mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY)
  viewportMobile.value = mediaQuery.matches
  const update = (event: MediaQueryListEvent) => {
    viewportMobile.value = event.matches
  }

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', update)
  } else {
    mediaQuery.addListener?.(update)
  }
}

/**
 * 读取全局移动端状态。
 *
 * - 默认 device='pc'，不会随视口自动切换
 * - device='mobile' 强制移动端
 * - device='auto' 按 (max-width: 768px) 判断并响应视口变化
 *
 * 组件内部统一使用 `const { isMobile } = useMobile()`。
 */
export const useIsMobile = (): ComputedRef<boolean> => {
  ensureViewportMobile()
  const configured = inject<DeviceConfig>(GLOBAL_COMPONENT_DEVICE_KEY, undefined)

  return computed(() => {
    const device = unref(configured) ?? 'pc'
    if (device === 'mobile') return true
    if (device === 'auto') return viewportMobile.value
    return false
  })
}

export interface UseMobileReturn {
  isMobile: ComputedRef<boolean>
}

export const useMobile = (): UseMobileReturn => {
  return {
    isMobile: useIsMobile(),
  }
}

export default useMobile
