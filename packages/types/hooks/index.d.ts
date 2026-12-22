import type { ComputedRef, CSSProperties, MaybeRefOrGetter, Ref } from 'vue'
import type { ElementSize, MaybeComputedElementRef, UseResizeObserverOptions } from '@vueuse/core'
import type { SCommonProps } from '../component-props'

export interface UseBooleanReturn {
  state: Ref<boolean>
  set: (value: boolean) => void
  setTrue: () => void
  setFalse: () => void
  toggle: () => void
}

export declare function useBoolean(initialValue?: boolean): UseBooleanReturn

export declare function useClickOutside(
  elementRef: Ref<undefined | HTMLElement>,
  callback: (e: MouseEvent) => void,
): void

export interface UseFlexFillSizeOptions extends Omit<UseResizeObserverOptions, 'box'> {
  flex?: string
  overflow?: string
  box?: ResizeObserverBoxOptions
  initialSize?: ElementSize
}

export declare function useFlexFillSize(
  target: MaybeComputedElementRef,
  options?: UseFlexFillSizeOptions,
): {
  width: Ref<number>
  height: Ref<number>
  stop: () => void
}

export declare function useEventListener(
  target: Ref<EventTarget | null> | EventTarget,
  event: string,
  handler: (e: Event) => any,
): void

export declare const GLOBAL_COMPONENT_CONFIG_KEY = 'GLOBAL_COMPONENT_CONFIG'
export declare const GLOBAL_COMPONENT_COMMON_PROPS_KEY = '__globalProps'

export declare function useGlobalComponentConfig<T extends Record<string, any>>(
  componentKey: string,
  props: T,
): ComputedRef<T & Record<string, any>>

export interface UseLoadingReturn {
  loading: Ref<boolean>
  setLoading: (value: boolean) => void
  startLoading: () => void
  stopLoading: () => void
  withLoading: <T>(handler: () => T | Promise<T>) => Promise<T>
}

export declare function useLoading(initialValue?: boolean): UseLoadingReturn

export interface UsePaginationOptions {
  page?: number
  pageSize?: number
  total?: number | Ref<number>
  pageSizes?: number[]
  resetPageOnPageSizeChange?: boolean
}

export interface UsePaginationReturn {
  page: Ref<number>
  pageSize: Ref<number>
  total: Ref<number>
  pageSizes: number[]
  pageCount: ComputedRef<number>
  offset: ComputedRef<number>
  limit: ComputedRef<number>
  setPage: (value: number) => void
  setPageSize: (value: number) => void
  setTotal: (value: number) => void
  resetPage: () => void
  reset: () => void
}

export declare function usePagination(options?: UsePaginationOptions): UsePaginationReturn

export interface UseRefreshOptions {
  enableShortcut?: MaybeRefOrGetter<boolean>
  shortcut?: MaybeRefOrGetter<string>
}

export interface UseRefreshReturn {
  refreshKey: Ref<number>
  refresh: () => void
}

export declare function useRefresh(options?: UseRefreshOptions): UseRefreshReturn

export interface UseCommonPropsReturn {
  commonStyle: ComputedRef<CSSProperties>
  commonClass: ComputedRef<Record<string, boolean>>
}

export declare function useCommonProps(source: MaybeRefOrGetter<SCommonProps>): UseCommonPropsReturn

export declare const GLOBAL_COMPONENT_DEVICE_KEY = 'GLOBAL_COMPONENT_DEVICE'
export declare const MOBILE_MEDIA_QUERY = '(max-width: 768px)'

export interface UseMobileReturn {
  isMobile: ComputedRef<boolean>
}

export declare function useIsMobile(): ComputedRef<boolean>
export declare function useMobile(): UseMobileReturn
