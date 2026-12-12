import type { Component } from 'vue'
import type {
  SFlexAlign,
  SFlexAlignContent,
  SFlexDirection,
  SFlexGap,
  SFlexGapValue,
  SFlexJustify,
  SFlexWrap,
} from '../component-props'
import type { SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/flex/home.html | 查看文档}
 *
 * 支持所有 align / justify / alignContent 取值的布尔简写（ac、jsb、acc 等），完整属性优先；s-flex 弹性布局组件，支持方向及 column 垂直排列简写、换行、多行对齐、gap 单值或 [水平, 垂直] 数组、inline-flex 及容器伸缩和尺寸。
 *
 * 先提示 sybz 自身属性。
 */
export type SFlexComponent = {
  install: (app: import('vue').App) => void
  new <SFlex文档 = 'https://liulihao88.github.io/sybz-components/components/flex/home.html'>(): {
    $props: {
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
      direction?: SFlexDirection
      /** 简写：true 等价于 direction="column"；未显式设置 direction 时生效 */
      column?: boolean
      /** 是否换行；true 等价于 wrap，false 等价于 nowrap */
      wrap?: boolean | SFlexWrap
      justify?: SFlexJustify
      align?: SFlexAlign
      alignContent?: SFlexAlignContent
      inline?: boolean
      flex?: string
      /** 子元素间距；单值同时控制 x/y，数组 [x, y] 分别控制水平/垂直间距；裸写或 true 等价于 small */
      gap?: SFlexGap
      component?: string | Component
    } & SybzStyleProps
    $slots: {
      default?: () => any
    }
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/flex/home.html | 查看文档}
 */
declare const SFlex: SFlexComponent
export default SFlex
