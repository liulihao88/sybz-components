import type { InjectionKey } from 'vue'
import type { SFieldValidateResult } from '../types/component-props'

/** 组内字段暴露给 s-field-group 的校验能力 */
export interface SFieldGroupFieldApi {
  validate: (options?: { showMessage?: boolean }) => Promise<boolean>
  /** 返回带错误文案的校验结果；s-field-group 用它按 s-form 的规则汇总提示 */
  validateResult?: () => Promise<SFieldValidateResult>
  /** 字段标题，用于错误状态对象的 key 和 detail 提示 */
  label?: () => string | undefined
  clearValidate: () => void
}

/** s-field-group 通过 provide/inject 收集组内字段 */
export interface SFieldGroupContext {
  register: (field: SFieldGroupFieldApi) => void
  unregister: (field: SFieldGroupFieldApi) => void
}

export const S_FIELD_GROUP_KEY: InjectionKey<SFieldGroupContext> = Symbol('SFieldGroup')
