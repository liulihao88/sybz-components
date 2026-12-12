<template>
  <component
    :is="component"
    :style="[flexStyles, style]"
    class="s-flex"
    :class="{ 's-flex--gap': hasGap, 's-flex--inline': inline }"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import { parseGap, type Gap } from '@/hooks/parseGap'
import { useStyleProps } from '@/hooks/useStyleProps'

defineOptions({
  name: 'SFlex',
})

interface FlexProps {
  /** 等价于 align="start"；完整属性优先，默认 false */
  as?: boolean
  /** 等价于 align="end"；完整属性优先，默认 false */
  ae?: boolean
  /** 等价于 align="center"；完整属性优先，默认 false */
  ac?: boolean
  /** 等价于 align="baseline"；完整属性优先，默认 false */
  ab?: boolean
  /** 等价于 align="stretch"；完整属性优先，默认 false */
  ast?: boolean
  /** 等价于 align="normal"；完整属性优先，默认 false */
  an?: boolean
  /** 等价于 justify="start"；完整属性优先，默认 false */
  js?: boolean
  /** 等价于 justify="end"；完整属性优先，默认 false */
  je?: boolean
  /** 等价于 justify="center"；完整属性优先，默认 false */
  jc?: boolean
  /** 等价于 justify="space-between"；完整属性优先，默认 false */
  jsb?: boolean
  /** 等价于 justify="space-around"；完整属性优先，默认 false */
  jsa?: boolean
  /** 等价于 justify="space-evenly"；完整属性优先，默认 false */
  jse?: boolean
  /** 等价于 justify="normal"；完整属性优先，默认 false */
  jn?: boolean
  /** 等价于 alignContent="start"；完整属性优先，默认 false */
  acs?: boolean
  /** 等价于 alignContent="end"；完整属性优先，默认 false */
  ace?: boolean
  /** 等价于 alignContent="center"；完整属性优先，默认 false */
  acc?: boolean
  /** 等价于 alignContent="stretch"；完整属性优先，默认 false */
  acst?: boolean
  /** 等价于 alignContent="space-between"；完整属性优先，默认 false */
  acsb?: boolean
  /** 等价于 alignContent="space-around"；完整属性优先，默认 false */
  acsa?: boolean
  /** 等价于 alignContent="space-evenly"；完整属性优先，默认 false */
  acse?: boolean
  /** 等价于 alignContent="normal"；完整属性优先，默认 false */
  acn?: boolean
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  /** 简写：等价于 direction="column"，未显式设置 direction 时生效 */
  column?: boolean
  wrap?: boolean | 'nowrap' | 'wrap' | 'wrap-reverse'
  justify?: 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'space-evenly' | 'normal'
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch' | 'normal'
  alignContent?: 'start' | 'end' | 'center' | 'stretch' | 'space-between' | 'space-around' | 'space-evenly' | 'normal'
  inline?: boolean
  flex?: string
  gap?: Gap
  component?: string | Component
}

// --- Props 定义 ---
const props = withDefaults(defineProps<FlexProps>(), {
  column: false,
  wrap: 'nowrap',
  inline: false,
  flex: '',
  gap: '0px', // small default large
  component: 'div',
})
const { style } = useStyleProps()

const resolvedDirection = computed(() => props.direction ?? (props.column ? 'column' : 'row'))
const gapValues = computed(() => parseGap(props.gap))
const hasGap = computed(() =>
  [gapValues.value.x, gapValues.value.y].some((value) => !/^0(?:[a-z%]+)?$/i.test(String(value).trim())),
)
const wrapValue = computed(() => {
  if (props.wrap === true) return 'wrap'
  if (props.wrap === false) return 'nowrap'
  return props.wrap
})

const resolvedAlign = computed(() => {
  const value =
    props.align ??
    (props.as ? 'start' : undefined) ??
    (props.ae ? 'end' : undefined) ??
    (props.ac ? 'center' : undefined) ??
    (props.ab ? 'baseline' : undefined) ??
    (props.ast ? 'stretch' : undefined) ??
    (props.an ? 'normal' : undefined) ??
    'normal'
  return value === 'normal' ? undefined : value
})
const resolvedJustify = computed(() => {
  const value =
    props.justify ??
    (props.js ? 'start' : undefined) ??
    (props.je ? 'end' : undefined) ??
    (props.jc ? 'center' : undefined) ??
    (props.jsb ? 'space-between' : undefined) ??
    (props.jsa ? 'space-around' : undefined) ??
    (props.jse ? 'space-evenly' : undefined) ??
    (props.jn ? 'normal' : undefined) ??
    'normal'
  return value === 'normal' ? undefined : value
})
const resolvedAlignContent = computed(() => {
  const value =
    props.alignContent ??
    (props.acs ? 'start' : undefined) ??
    (props.ace ? 'end' : undefined) ??
    (props.acc ? 'center' : undefined) ??
    (props.acst ? 'stretch' : undefined) ??
    (props.acsb ? 'space-between' : undefined) ??
    (props.acsa ? 'space-around' : undefined) ??
    (props.acse ? 'space-evenly' : undefined) ??
    (props.acn ? 'normal' : undefined) ??
    'normal'
  return value === 'normal' ? undefined : value
})

// --- 计算 Style ---
const flexStyles = computed(() => {
  return {
    'flex-direction': resolvedDirection.value,
    'flex-wrap': wrapValue.value,
    'justify-content': resolvedJustify.value,
    'align-items': resolvedAlign.value,
    'align-content': resolvedAlignContent.value,
    flex: props.flex && props.flex !== 'normal' ? props.flex : undefined,
    'row-gap': gapValues.value.y,
    'column-gap': gapValues.value.x,
  }
})
</script>

<style scoped lang="scss">
.s-flex {
  display: flex;
  box-sizing: border-box;
  min-width: 0; /* Important for flex items to shrink properly */
}

.s-flex--inline {
  display: inline-flex;
}

.s-flex--gap > :deep(.el-button + .el-button),
.s-flex--gap > :deep(.s-icon + .s-icon) {
  margin-left: 0;
}
</style>
