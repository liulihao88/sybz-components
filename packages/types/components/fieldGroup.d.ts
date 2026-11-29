import type { SFieldGroupProps } from '../component-props'
import type { SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/fieldGroup/home.html | 查看文档}
 *
 * s-field-group 字段分组组件，把独立使用的 s-input / s-select 等字段控件包在一起，用组件的 ref 一次校验、清除组内所有字段；字段注册到最近的 s-field-group，支持嵌套汇总。
 *
 * 先提示 sybz 自身属性。
 */
export type SFieldGroupComponent = {
  install: (app: import('vue').App) => void
  new <SFieldGroup文档 = 'https://liulihao88.github.io/sybz-components/components/fieldGroup/home.html'>(): {
    $props: {
      /** 组内字段校验失败时的提示文案；不传时按失败类型自动选择，传空字符串可关闭提示 */
      message?: string
      /** 是否在提示文案后追加失败字段标题，默认 false */
      detail?: boolean
      /** 校验失败时是否显示 $toast 提示，默认 true */
      showMessage?: boolean
    } & SybzStyleProps
    $slots: {
      default?: () => any
    }
    validate: (options?: { message?: string; detail?: boolean; showMessage?: boolean }) => Promise<Record<string, any>>
    clearValidate: () => void
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/fieldGroup/home.html | 查看文档}
 */
declare const SFieldGroup: SFieldGroupComponent
export default SFieldGroup
