import { computed, getCurrentInstance, inject, unref } from 'vue'
import type { CSSProperties, ComputedRef } from 'vue'
import { processWidth } from '@sybz-components/utils'
import type { SybzComponentSize } from '@/types/component-props'
import { GLOBAL_COMPONENT_COMMON_PROPS_KEY, GLOBAL_COMPONENT_CONFIG_KEY } from './useGlobalComponentConfig'

/**
 * Mantine 风格的「样式简写属性」(Style Props)。
 *
 * 所有 sybz 组件都通过全局 mixin（见 packages/index.ts）自动接受这些属性，
 * 并在挂载/更新时自动应用到组件根元素上，组件无需逐个声明、也无需手动接入。
 * 需要声明式控制时，仍可通过 `useStyleProps()` 或模板中的 `$styleProps` 获取
 * 解析后的 CSS 样式对象。
 *
 * 数值会自动补全为 `px`（长度类属性），例如 `m={10}` → `margin: 10px`；
 * 关键词类属性（如 `ta`、`pos`、`bg`、`c`）原样透传。
 */

// 简写属性 → CSS 属性（值为数组表示一个简写同时设置多个 CSS 属性）
export const STYLE_PROP_MAP = {
  // 内边距与外边距
  m: 'margin',
  mt: 'margin-top',
  mb: 'margin-bottom',
  ml: 'margin-left',
  mr: 'margin-right',
  mx: ['margin-left', 'margin-right'],
  my: ['margin-top', 'margin-bottom'],
  p: 'padding',
  pt: 'padding-top',
  pb: 'padding-bottom',
  pl: 'padding-left',
  pr: 'padding-right',
  px: ['padding-left', 'padding-right'],
  py: ['padding-top', 'padding-bottom'],
  // 字体与文本
  fs: 'font-size',
  fw: 'font-weight',
  bold: 'font-weight',
  lh: 'line-height',
  ta: 'text-align',
  tt: 'text-transform',
  td: 'text-decoration',
  ff: 'font-family',
  lts: 'letter-spacing',
  // 尺寸与定位
  width: 'width',
  height: 'height',
  w: 'width',
  h: 'height',
  minw: 'min-width',
  maxw: 'max-width',
  minh: 'min-height',
  maxh: 'max-height',
  pos: 'position',
  top: 'top',
  bottom: 'bottom',
  left: 'left',
  right: 'right',
  inset: 'inset',
  z: 'z-index',
  cursor: 'cursor',
  // 弹性盒子
  flex: 'flex',
  alignSelf: 'align-self',
  order: 'order',
  // 背景与边框
  bg: 'background',
  color: 'color',
  c: 'color',
  opacity: 'opacity',
  bd: 'border',
  bdr: 'border-right',
  bdl: 'border-left',
  bdt: 'border-top',
  bdb: 'border-bottom',
  br: 'border-radius',
} as const

export type SybzStylePropKey = keyof typeof STYLE_PROP_MAP

/** 尺寸 token → 像素值（复用组件库的 small / default / large 约定） */
export const SIZE_PRESETS: Record<SybzComponentSize, string> = {
  small: '8px',
  default: '16px',
  large: '24px',
}

/**
 * 只在块级 / 行内块元素上生效的简写属性。
 *
 * `span` 等行内元素会忽略纵向 margin / padding 和宽高（横向 margin / padding 正常生效），
 * 组件可据此把根元素自动切换为 `display: inline-block`，无需用户额外传 `component="div"`。
 */
export const BLOCK_ONLY_STYLE_PROP_KEYS = new Set<SybzStylePropKey>([
  'm',
  'my',
  'mt',
  'mb',
  'p',
  'py',
  'pt',
  'pb',
  'w',
  'h',
  'width',
  'height',
  'minw',
  'maxw',
  'minh',
  'maxh',
])

/**
 * 判断是否使用了仅在块级 / 行内块元素上生效的简写属性。
 * 取值规则与 `resolveStyleProps` 保持一致：跳过 `undefined / null / false / ''`。
 */
export const usesBlockOnlyStyleProps = (source: Record<string, unknown>, exclude: Iterable<string> = []): boolean => {
  const excluded = new Set(exclude)
  for (const key of BLOCK_ONLY_STYLE_PROP_KEYS) {
    if (excluded.has(key)) continue
    const value = source[key]
    if (value === undefined || value === null || value === false || value === '') continue
    return true
  }
  return false
}

/** 裸写时采用 small 的内外边距简写。 */
const SPACING_PROP_KEYS = new Set<SybzStylePropKey>([
  'm',
  'mt',
  'mb',
  'ml',
  'mr',
  'mx',
  'my',
  'p',
  'pt',
  'pb',
  'pl',
  'pr',
  'px',
  'py',
])

/** 数值需要自动补全为 `px` 的长度类属性（字符串走 processWidth：`'14'` → `'14px'`，`'1rem'` 原样保留） */
const LENGTH_PROP_KEYS = new Set<SybzStylePropKey>([
  'm',
  'mt',
  'mb',
  'ml',
  'mr',
  'mx',
  'my',
  'p',
  'pt',
  'pb',
  'pl',
  'pr',
  'px',
  'py',
  'w',
  'h',
  'width',
  'height',
  'minw',
  'maxw',
  'minh',
  'maxh',
  'fs',
  'lts',
  'top',
  'bottom',
  'left',
  'right',
  'br',
])

/** 公共文字色名称映射到各主题 token；default 对应常用正文色。 */
const TEXT_COLOR_TOKENS = {
  sybz: {
    main: 'text',
    default: 'text-regular',
    regular: 'text-regular',
    secondary: 'text-secondary',
    disabled: 'text-placeholder',
    placeholder: 'text-placeholder',
  },
  ch: {
    main: 'text',
    default: 'text-regular',
    regular: 'text-regular',
    secondary: 'text-muted',
    disabled: 'text-secondary',
    placeholder: 'text-muted',
  },
  sjs: {
    main: 'text',
    default: 'text-regular',
    regular: 'text-regular',
    secondary: 'text-secondary',
    disabled: 'text-muted',
    placeholder: 'text-muted',
  },
} as const

/** 语义色名称 → 主题 token；`error` 为 `danger` 的别名，随主题切换。 */
const THEME_COLOR_TOKENS = {
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  error: 'danger',
  info: 'info',
} as const

export type SybzThemeColorName = keyof typeof THEME_COLOR_TOKENS

export type SybzTextColor =
  | keyof typeof TEXT_COLOR_TOKENS.sybz
  | SybzThemeColorName
  | 'blue'
  | 'red'
  | 'green'
  | 'yellow'
  | 'white'
  | 'black'
  | (string & {})

const getThemePrefix = (theme: unknown): keyof typeof TEXT_COLOR_TOKENS =>
  theme === 'chenghua' ? 'ch' : theme === 'shijingshan' || theme === 'gulou' ? 'sjs' : 'sybz'

const hasOwn = (source: object, key: string) => Object.prototype.hasOwnProperty.call(source, key)

/**
 * 解析文字色：
 * - 语义色（primary / success / warning / danger / error / info）→ 当前主题 token
 * - 文字层级名称（main / default / secondary 等）→ 当前主题 token
 * - CSS 标准颜色名和任意 CSS 颜色原样透传
 */
export const resolveStyleColor = (value: string, theme?: unknown): string => {
  const prefix = getThemePrefix(theme)
  const semantic = hasOwn(THEME_COLOR_TOKENS, value) ? THEME_COLOR_TOKENS[value as SybzThemeColorName] : undefined
  if (semantic) return `var(--s-${prefix}-${semantic})`
  const token = hasOwn(TEXT_COLOR_TOKENS[prefix], value)
    ? TEXT_COLOR_TOKENS[prefix][value as keyof typeof TEXT_COLOR_TOKENS.sybz]
    : undefined
  return token ? `var(--s-${prefix}-${token})` : value
}

/** 语义状态色（type 等属性使用）与 `color` / `c` 共用同一套主题色解析。 */
export const resolveThemeColor = (type: string, theme?: unknown): string => resolveStyleColor(type, theme)

const getConfiguredTheme = (source: Record<string, unknown>, config: Record<string, any> | undefined) => {
  if (source.theme && source.theme !== 'default') return source.theme
  return config?.[GLOBAL_COMPONENT_COMMON_PROPS_KEY]?.theme ?? source.theme
}

const toStyleValue = (key: SybzStylePropKey, value: unknown): unknown => {
  if (typeof value === 'number') {
    // inset 也按四边长度处理：数字补全为 px
    return LENGTH_PROP_KEYS.has(key) || key === 'inset' ? `${value}px` : value
  }

  if (typeof value === 'string') {
    // T-shirt 尺寸 token 优先（xs/sm/md/lg/xl）
    if (value in SIZE_PRESETS) {
      return SIZE_PRESETS[value as SybzComponentSize]
    }

    if (LENGTH_PROP_KEYS.has(key)) {
      return processWidth(value, true)
    }
  }

  return value
}

/** 组件自身声明的 prop 名（用于跳过，避免与组件已有同名 prop 重复应用） */
const getOwnPropKeys = (type: any): string[] => {
  const raw = type?.props
  if (Array.isArray(raw)) return raw
  if (raw && typeof raw === 'object') return Object.keys(raw)
  return []
}

export const resolveStyleProps = (
  source: Record<string, unknown>,
  options: { exclude?: Iterable<string>; theme?: unknown } = {},
): CSSProperties => {
  const exclude = new Set(options.exclude ?? [])
  const style: Record<string, unknown> = {}

  for (const key of Object.keys(STYLE_PROP_MAP) as SybzStylePropKey[]) {
    if (exclude.has(key)) continue
    const value = source[key]
    if (value === undefined || value === null || value === false || value === '') continue

    const css = STYLE_PROP_MAP[key]
    const targets: string[] = typeof css === 'string' ? [css] : [...css]
    const resolvedValue =
      value === true && (SPACING_PROP_KEYS.has(key) || key === 'br')
        ? 'small'
        : value === true && (key === 'w' || key === 'h' || key === 'width' || key === 'height')
          ? '100%'
          : value === true && key === 'cursor'
            ? 'pointer'
            : value === true && (key === 'fw' || key === 'bold')
              ? 'bold'
              : value
    for (const target of targets)
      style[target] =
        (key === 'color' || key === 'c') && typeof resolvedValue === 'string'
          ? resolveStyleColor(resolvedValue, options.theme)
          : toStyleValue(key, resolvedValue)
  }

  return style as CSSProperties
}

/**
 * 在组件内部解析样式简写属性。
 *
 * 返回的 `style` 直接绑定到根元素：`:style="[ownStyle, style]"`。
 * 已自动跳过组件自身声明的同名 prop（如 s-flex 的 flex），避免重复应用。
 */
export function useStyleProps(): {
  style: ComputedRef<CSSProperties>
  /** 是否使用了仅在块级 / 行内块元素上生效的简写属性（纵向内外边距、宽高等） */
  hasBlockOnlyStyleProps: ComputedRef<boolean>
} {
  const instance = getCurrentInstance()
  const config = inject<Record<string, any>>(GLOBAL_COMPONENT_CONFIG_KEY, {})

  // 优先取 props（全局 mixin 会把样式简写声明为 prop），attrs 作为兜底
  const source = computed<Record<string, unknown>>(() => ({
    ...(instance?.attrs ?? {}),
    ...(instance?.props ?? {}),
  }))

  const style = computed<CSSProperties>(() =>
    resolveStyleProps(source.value, {
      exclude: getOwnPropKeys(instance?.type),
      theme: getConfiguredTheme(source.value, unref(config)),
    }),
  )

  const hasBlockOnlyStyleProps = computed(() => usesBlockOnlyStyleProps(source.value, getOwnPropKeys(instance?.type)))

  return { style, hasBlockOnlyStyleProps }
}

/** 供 app.mixin 使用的全局样式属性声明 */
export const styleProps = Object.fromEntries(
  (Object.keys(STYLE_PROP_MAP) as SybzStylePropKey[]).map((key) => [
    key,
    {
      type:
        SPACING_PROP_KEYS.has(key) ||
        key === 'br' ||
        key === 'w' ||
        key === 'h' ||
        key === 'width' ||
        key === 'height' ||
        key === 'fw' ||
        key === 'bold'
          ? [Boolean, String, Number]
          : key === 'cursor'
            ? [Boolean, String]
            : [String, Number],
    },
  ]),
) as Record<SybzStylePropKey, { type: unknown }>

/**
 * 全局 mixin：让所有 sybz 组件自动「接受」样式简写属性（无需逐个声明），
 * 并暴露 `$styleProps` 计算属性（Options API 组件可直接 `:style="$styleProps"`）。
 *
 * 注意：mixin 只负责「声明 prop + 计算样式」，无法知道每个组件该把样式挂到哪个
 * 根元素上（有的组件根是 div，有的是 el-button/tooltip 等包装组件），所以仍需要
 * 组件在正确的根元素上绑定 `:style`（`<script setup>` 组件用 `useStyleProps()`）。
 *
 * 在 packages/index.ts 的 install 中通过 app.mixin(stylePropsMixin) 注册。
 */
export const stylePropsMixin = {
  props: styleProps,
  computed: {
    $styleProps(): CSSProperties {
      const instance = (this as any).$
      const source = this.$props as Record<string, unknown>
      const config = instance?.provides?.[GLOBAL_COMPONENT_CONFIG_KEY] as Record<string, any> | undefined
      return resolveStyleProps(source, {
        exclude: getOwnPropKeys(instance?.type),
        theme: getConfiguredTheme(source, unref(config)),
      })
    },
  },
}
