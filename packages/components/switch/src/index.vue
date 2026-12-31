<script setup lang="ts">
import type { SybzComponentTheme } from '../../../types/component-props'
import { computed, ref } from 'vue'
import { processWidth } from '@sybz-components/utils'
import SCompTitle from '@/components/compTitle/src/index.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'

defineOptions({
  name: 'SSwitch',
  inheritAttrs: false,
})

interface SwitchProps {
  title?: string
  required?: boolean
  compTitleStyle?: Record<string, any>
  theme?: SybzComponentTheme
  beforeChange?: (...args: any[]) => any
  text?: string
  activeText?: string
  inactiveText?: string
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  loading?: boolean
}

const props = withDefaults(defineProps<SwitchProps>(), {
  title: '',
  required: false,
  compTitleStyle: undefined,
  theme: 'default',
  beforeChange: undefined,
  text: '',
  width: '',
  height: '',
  loading: false,
})
const mergedProps = useGlobalComponentConfig('switch', props)
const { style } = useStyleProps()

const beforeChangeLoading = ref(false)

const beforeChangeHandler = async () => {
  const beforeChange = mergedProps.value.beforeChange
  if (!beforeChange) return true
  try {
    beforeChangeLoading.value = true
    const result = await beforeChange()
    return result !== false
  } catch {
    return false
  } finally {
    beforeChangeLoading.value = false
  }
}

const switchLoading = computed(() => Boolean(mergedProps.value.loading) || beforeChangeLoading.value)

const resolveDimension = (
  value: string | number | boolean | undefined,
  alias: string | number | boolean | undefined,
) => {
  if (value === false) return false
  if (value === undefined || value === '') return alias
  return value
}

const handleWidth = computed(() => {
  const width = resolveDimension(mergedProps.value.width, mergedProps.value.w)
  return width ? processWidth(width, true) : 'unset'
})

const handleHeight = computed(() => {
  const height = resolveDimension(mergedProps.value.height, mergedProps.value.h)
  return height ? processWidth(height, true) : undefined
})

const switchActiveText = computed(() => mergedProps.value.activeText ?? mergedProps.value.text)
const switchInactiveText = computed(() => mergedProps.value.inactiveText ?? mergedProps.value.text)

const hasCustomHeight = computed(() => Boolean(handleHeight.value))

const switchClass = computed(() => ({
  's-switch--chenghua': mergedProps.value.theme === 'chenghua',
  's-switch--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-switch--sybz': mergedProps.value.theme === 'sybz',
  's-custom-switch--custom-height': hasCustomHeight.value,
}))
</script>

<template>
  <span class="s-switch-box" :style="style">
    <SCompTitle
      :title="mergedProps.title"
      type="label"
      :required="mergedProps.required"
      :comp-title-style="mergedProps.compTitleStyle"
    />
    <el-switch
      v-bind="{ 'inline-prompt': true, disabled: mergedProps.disabled, ...$attrs }"
      class="s-custom-switch"
      :class="switchClass"
      :active-text="switchActiveText"
      :inactive-text="switchInactiveText"
      :loading="switchLoading"
      :before-change="beforeChangeHandler"
      :style="{ '--switch-width': handleWidth, '--switch-height': handleHeight }"
    >
      <template v-for="(_, name) in $slots" #[name]="scope">
        <slot :name="name" v-bind="scope ?? {}" />
      </template>
    </el-switch>
  </span>
</template>

<style lang="scss" scoped>
.s-switch-box {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}

.s-custom-switch {
  flex-direction: row-reverse; /* 反转子元素的顺序 */
  align-items: center;
  margin-right: 8px;
  :deep(.el-switch__label--right) {
    order: 1; /* 将active-text放在左边 */
    margin-right: 8px;
    margin-left: 0;
    font-weight: 900;
  }
  :deep(.el-switch__label--left) {
    margin-left: 8px;
    margin-right: 0;
    font-weight: 900;
  }
  :deep(.el-switch__core) {
    width: var(--switch-width) !important;
  }
  &.s-custom-switch--custom-height {
    :deep(.el-switch__core) {
      height: var(--switch-height) !important;
      border-radius: calc(var(--switch-height) / 2) !important;
    }
    :deep(.el-switch__core .el-switch__inner) {
      height: calc(var(--switch-height) - 4px) !important;
    }
    :deep(.el-switch__action) {
      width: calc(var(--switch-height) - 4px) !important;
      height: calc(var(--switch-height) - 4px) !important;
    }
    &:not(.is-checked) {
      :deep(.el-switch__core .el-switch__inner) {
        padding-left: calc(var(--switch-height) - 2px) !important;
      }
    }
    &.is-checked {
      :deep(.el-switch__core .el-switch__action) {
        left: calc(100% - var(--switch-height) + 3px) !important;
      }
      :deep(.el-switch__core .el-switch__inner) {
        padding-right: calc(var(--switch-height) - 2px) !important;
      }
    }
  }
}
</style>
