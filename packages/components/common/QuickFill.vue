<template>
  <span v-if="options.length" class="s-quick-fill">
    <s-radio
      clearable
      v-bind="quickAttrs"
      :model-value="modelValue"
      :options="options"
      variant="button"
      :size="size"
      :disabled="disabled"
      aria-label="快速填充值"
      @update:model-value="handleUpdate"
    />
  </span>
</template>

<script setup lang="ts">
import SRadio from '@/components/radio/src/index.vue'
import type { SQuickFillOption, SybzRecord } from '../../types/component-props'

defineOptions({
  name: 'SQuickFill',
})

interface QuickFillProps {
  modelValue?: any
  options?: SQuickFillOption[]
  size?: 'small' | 'default' | 'large'
  disabled?: boolean
  quickAttrs?: SybzRecord
}

const props = withDefaults(defineProps<QuickFillProps>(), {
  modelValue: undefined,
  options: () => [],
  size: 'small',
  disabled: false,
  quickAttrs: () => ({}),
})

const emits = defineEmits<{
  'update:modelValue': [value: any]
  select: [value: any, option: SQuickFillOption | undefined, index: number]
}>()

const handleUpdate = (value: any) => {
  emits('update:modelValue', value)
  const index = props.options.findIndex((option) => Object.is(option.value, value))
  emits('select', value, props.options[index], index)
}
</script>

<style scoped lang="scss">
.s-quick-fill {
  display: inline-flex;
  flex: none;
  align-items: center;
  height: 100%;
  max-width: 100%;

  :deep(.s-radio-box) {
    min-width: 0;
  }

  :deep(.el-radio-group) {
    flex-wrap: nowrap;
  }

  :deep(.el-radio-button__inner) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
