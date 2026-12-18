import { computed, getCurrentInstance, inject, onBeforeUpdate, ref, unref, type ComputedRef } from 'vue'
import { resolveSybzComponentTheme } from '../utils/src/theme'
import { resolveSizeAliases } from './useSizeAliases'

export const GLOBAL_COMPONENT_CONFIG_KEY = 'GLOBAL_COMPONENT_CONFIG'
export const GLOBAL_COMPONENT_COMMON_PROPS_KEY = '__globalProps'

type GlobalComponentConfig = Record<string, Record<string, any> | undefined>

const hyphenate = (key: string) => key.replace(/\B([A-Z])/g, '-$1').toLowerCase()
const hasOwn = (target: Record<string, any>, key: string) => Object.prototype.hasOwnProperty.call(target, key)

const getCommonProps = <T extends Record<string, any>>(globalConfig: GlobalComponentConfig, props: T) => {
  const commonProps = globalConfig?.[GLOBAL_COMPONENT_COMMON_PROPS_KEY]
  if (!commonProps) return {}

  const matchedProps = Object.keys(props).reduce<Record<string, any>>((matchedProps, key) => {
    if (hasOwn(commonProps, key)) {
      matchedProps[key] = commonProps[key]
    }
    return matchedProps
  }, {})

  // Element Plus props forwarded through $attrs are not declared by many s-* wrappers.
  for (const key of ['clearable', 'disabled']) {
    if (hasOwn(commonProps, key)) matchedProps[key] = commonProps[key]
  }

  return matchedProps
}

const getComponentConfig = <T extends Record<string, any>>(
  globalConfig: GlobalComponentConfig,
  componentKey: string,
  props: T,
) => {
  const componentConfig = globalConfig?.[componentKey]

  return {
    ...getCommonProps(globalConfig, props),
    ...(componentConfig ?? {}),
  }
}

const getExplicitProps = <T extends Record<string, any>>(
  rawProps: Record<string, any> | null | undefined,
  props: T,
) => {
  if (!rawProps) return {}

  const explicitProps = Object.keys(props).reduce<Record<string, any>>((explicitProps, key) => {
    if (hasOwn(rawProps, key) || hasOwn(rawProps, hyphenate(key))) {
      explicitProps[key] = props[key]
    }
    return explicitProps
  }, {})

  return explicitProps
}

const useGlobalComponentConfig = <T extends Record<string, any>>(componentKey: string, props: T) => {
  const globalConfig = inject<GlobalComponentConfig | ComputedRef<GlobalComponentConfig>>(
    GLOBAL_COMPONENT_CONFIG_KEY,
    {},
  )
  const instance = getCurrentInstance()
  const revision = ref(0)
  let previousRawProps = { ...instance?.vnode.props }
  // attrs 和原始 VNode 属性不保证响应式；显式传入默认值也应重新覆盖全局配置。
  onBeforeUpdate(() => {
    const rawProps = instance?.vnode.props ?? {}
    const keys = Object.keys(rawProps)
    if (
      keys.length !== Object.keys(previousRawProps).length ||
      keys.some((key) => rawProps[key] !== previousRawProps[key])
    ) {
      previousRawProps = { ...rawProps }
      revision.value++
    }
  })

  return computed(() => {
    revision.value
    const configured = getComponentConfig(unref(globalConfig), componentKey, props)
    const mergedProps = {
      ...props,
      ...configured,
      ...getExplicitProps(instance?.vnode.props, props),
    }

    const mergedRecord = resolveSizeAliases(mergedProps, props, configured, instance?.vnode.props) as Record<
      string,
      any
    >
    if (typeof mergedRecord.theme === 'string') {
      mergedRecord.theme = resolveSybzComponentTheme(mergedRecord.theme)
    }

    return mergedRecord
  }) as ComputedRef<T & Record<string, any>>
}

export default useGlobalComponentConfig
