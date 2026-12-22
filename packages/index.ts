// 兼容入口必须最先执行：语法降级后仍缺失的运行时 API 在这里一次性补齐。
import './compat/polyfills'
import './styles/index.scss'

import { computed, defineAsyncComponent, isReactive, reactive, watch, type App, type Component } from 'vue'

import registerDirectives from './directives/gDirectives.js'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import type { SybzComponentsInstallOptions } from './types/index.ts'

import SSvg from './components/svg/index.ts'
export { createImageResolver } from './components/image'
export { addIcon as addIconifyIcon, addCollection as addIconifyCollection } from '@iconify/vue'
export type { IconifyIcon } from '@iconify/vue'
import { GLOBAL_COMPONENT_COMMON_PROPS_KEY, GLOBAL_COMPONENT_CONFIG_KEY } from './hooks/useGlobalComponentConfig'
import { GLOBAL_COMPONENT_DEVICE_KEY } from './hooks/useMobile'
import { stylePropsMixin } from './hooks/useStyleProps'
import { $toast } from '@sybz-components/utils'
import { applySybzThemeColors } from './theme.ts'

export { resetSybzThemeColors, setSybzThemeColors } from './theme.ts'
export type { SConfigProviderProps } from './components/configProvider/src/types'

type InstallableComponent = Component & {
  name?: string
  __name?: string
}

const componentsWithoutCharts = import.meta.glob<InstallableComponent>(
  [
    './components/*/index.ts',
    './components/company/*/index.ts',
    '!./components/chart/index.ts',
    '!./components/company/chart/index.ts',
    '!./components/company/countBar/index.ts',
    '!./components/company/countBarOld/index.ts',
    '!./components/company/objectLine/index.ts',
    '!./components/company/quotaPie/index.ts',
    '!./components/markdown/index.ts',
    '!./components/json/index.ts',
    '!./components/documentPreview/index.ts',
    '!./components/onlyoffice/index.ts',
    '!./components/preview/index.ts',
  ],
  {
    eager: true,
    import: 'default',
  },
)

// 重功能组件仍由默认插件注册，但只在首次渲染时加载其实现。
const asyncComponentLoaders = import.meta.glob<{ default: InstallableComponent }>([
  './components/markdown/index.ts',
  './components/json/index.ts',
  './components/documentPreview/index.ts',
  './components/onlyoffice/index.ts',
  './components/preview/index.ts',
])

const asyncComponents = Object.fromEntries(
  [
    ['./components/markdown/index.ts', 'SMarkdown'],
    ['./components/json/index.ts', 'SJson'],
    ['./components/documentPreview/index.ts', 'SDocumentPreview'],
    ['./components/onlyoffice/index.ts', 'SOnlyoffice'],
    ['./components/preview/index.ts', 'SPreview'],
  ].map(([path, name]) => {
    const loader = asyncComponentLoaders[path]
    if (!loader) throw new Error(`Missing async component: ${path}`)
    return [
      path,
      Object.assign(
        defineAsyncComponent(() => loader().then((module) => module.default)),
        { name },
      ),
    ]
  }),
)

const allComponents = {
  ...componentsWithoutCharts,
  ...asyncComponents,
}

// 1. 批量导出所有组件（作为命名导出）
export const components = Object.values(allComponents).reduce((acc, component) => {
  const name = component.name || 's' + component.__name
  acc[name] = component
  return acc
}, {})

// 按需导入
export { SSvg }
export * from './hooks'
export type {
  ScheduleCalendarDay,
  ScheduleCalendarEmits,
  ScheduleCalendarProps,
  ScheduleCalendarTask,
  ScheduleCalendarView,
} from './components/company/scheduleCalendar/src/types'

const isConfigRecord = (value: unknown): value is Record<string, any> => {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

const toLine = (text: string, connect = '-') =>
  text
    .replace(/([A-Z])/g, (match, _letter, offset) =>
      offset === 0 ? match.toLowerCase() : `${connect}${match.toLowerCase()}`,
    )
    .toLowerCase()

const lowerFirst = (value: string) => value.charAt(0).toLowerCase() + value.slice(1)

const getComponentOptionKey = (component: any) => {
  const name = component.name || `s${component.__name || ''}`

  if (!name) return ''

  if (/^S[A-Z]/.test(name)) {
    return lowerFirst(name.slice(1))
  }

  return lowerFirst(name)
}

const componentConfigKeys = new Set([
  ...Object.values(allComponents).map(getComponentOptionKey).filter(Boolean),
  'quickFill',
])

const installOptionKeys = new Set(['registerDirectives', 'registerElementPlusIcons', 'themeColors', 'device'])

const shouldInstallOption = (value: boolean | undefined) => value !== false

const resolveGlobalComponentConfig = (options: SybzComponentsInstallOptions = {}) => {
  if (!isConfigRecord(options)) return {}

  const commonProps: Record<string, any> = {}
  const resolvedConfig: Record<string, Record<string, any>> = {}

  Object.entries(options).forEach(([key, value]) => {
    if (installOptionKeys.has(key)) {
      return
    }

    if (componentConfigKeys.has(key)) {
      if (isConfigRecord(value)) {
        resolvedConfig[key] = value
      }
      return
    }

    commonProps[key] = value
  })

  if (Object.keys(commonProps).length) {
    resolvedConfig[GLOBAL_COMPONENT_COMMON_PROPS_KEY] = commonProps
  }

  return resolvedConfig
}

const install = (app: App, options: SybzComponentsInstallOptions = {}) => {
  app.config.globalProperties.$toast = $toast
  applySybzThemeColors(options.theme, options.themeColors)
  const componentDefaults = reactive(resolveGlobalComponentConfig(options))

  if (Object.keys(componentDefaults).length) {
    app.provide(GLOBAL_COMPONENT_CONFIG_KEY, componentDefaults)
  }

  // 默认 PC；auto 才按视口宽度自动判断，mobile 强制移动端。
  app.provide(
    GLOBAL_COMPONENT_DEVICE_KEY,
    computed(() => options.device ?? 'pc'),
  )

  // 全局注册样式简写属性（m / p / fs / bg / w / h 等），所有组件自动接受，无需逐个声明
  app.mixin(stylePropsMixin)

  if (isReactive(options)) {
    watch(
      () => options.theme,
      (theme) => {
        applySybzThemeColors(theme, options.themeColors)
        const commonProps = componentDefaults[GLOBAL_COMPONENT_COMMON_PROPS_KEY]
        if (commonProps) commonProps.theme = theme
      },
    )
  }

  Object.keys(allComponents).forEach((key) => {
    const component = allComponents[key]
    app.component(component.name || 's' + component.__name, component)
  })

  if (shouldInstallOption(options.registerDirectives)) {
    registerDirectives(app)
  }

  if (shouldInstallOption(options.registerElementPlusIcons)) {
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(`el-icon-${toLine(key)}`, component)
    }
  }
}

// @ts-ignore
if (typeof window !== 'undefined' && window.Vue) {
  // @ts-ignore
  install(window.Vue)
}

export function createSvg(iconDirs) {
  const res = {
    Svg: (props) => ({
      component: SSvg,
      props: { ...props, iconDirs }, // 将 iconDirs 传递给 SvgIcon 组件
    }),
  }
  return res
}

export default {
  // 导出的对象必须具有 install，才能被 Vue.use() 方法安装
  install,
  ...components,
}
