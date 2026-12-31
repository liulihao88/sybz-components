<template>
  <span
    v-if="mergedProps.options.length"
    class="s-quick-fill"
    @mousedown.capture="handleQuickMouseDown"
    @click.capture="handleQuickClick"
    @keydown.capture="handleQuickKeydown"
  >
    <s-radio
      clearable
      v-bind="mergedProps.quickAttrs"
      :model-value="mergedProps.modelValue"
      :options="mergedProps.options"
      variant="button"
      :size="mergedProps.size"
      :disabled="mergedProps.disabled"
      aria-label="快速填充值"
      :item-attrs="mergedProps.quickAttrs.itemAttrs ?? mergedProps.itemAttrs"
      @update:model-value="handleUpdate"
    />
  </span>
</template>

<script setup lang="ts">
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { usePressRepeat } from '@/hooks/usePressRepeat'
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
  itemAttrs?: SybzRecord
}

const props = withDefaults(defineProps<QuickFillProps>(), {
  modelValue: undefined,
  options: () => [],
  size: 'small',
  disabled: false,
  quickAttrs: () => ({}),
  itemAttrs: () => ({ style: { padding: '4px 6px' } }),
})

const mergedProps = useGlobalComponentConfig('quickFill', props)

const emits = defineEmits<{
  'update:modelValue': [value: any]
  select: [value: any, option: SQuickFillOption | undefined, index: number]
}>()
const { start: startOptionRepeat } = usePressRepeat()
let activeOptionIndex = -1
let suppressClick = false

const getOptionElements = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('.el-radio-button, .el-radio'))

const handleQuickMouseDown = (event: MouseEvent) => {
  if (event.button !== 0 || mergedProps.value.disabled) return
  if (!(event.target instanceof Element) || !(event.currentTarget instanceof HTMLElement)) return
  const optionEl = event.target.closest<HTMLElement>('.el-radio-button, .el-radio')
  if (!optionEl) return
  const index = getOptionElements(event.currentTarget).indexOf(optionEl)
  const option = mergedProps.value.options[index]
  if (index < 0 || !option || option.disabled) return

  activeOptionIndex = index
  suppressClick = false
  startOptionRepeat(() => {
    if (mergedProps.value.disabled) return
    const currentOption = mergedProps.value.options[activeOptionIndex]
    if (!currentOption || currentOption.disabled) return
    suppressClick = true
    emits('update:modelValue', currentOption.value)
    emits('select', currentOption.value, currentOption, activeOptionIndex)
  })
}

const handleQuickClick = (event: MouseEvent) => {
  if (!suppressClick) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
}

const ARROW_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Left', 'Right', 'Up', 'Down'])
const handleQuickKeydown = (event: KeyboardEvent) => {
  if (!ARROW_KEYS.has(event.key)) return
  event.preventDefault()
  event.stopPropagation()
}

const handleUpdate = (value: any) => {
  emits('update:modelValue', value)
  const index = mergedProps.value.options.findIndex((option) => Object.is(option.value, value))
  emits('select', value, mergedProps.value.options[index], index)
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

  // quickOptions 是连续操作按钮，不展示键盘方向键产生的选中焦点框。
  :deep(.s-radio-box--button .el-radio-button__original-radio:focus-visible + .el-radio-button__inner) {
    border-left: 0;
    outline: var(--el-border);
    outline-offset: 0;
    z-index: auto;
    border-radius: 0;
  }

  :deep(
    .s-radio-box--button
      .el-radio-button:first-child
      .el-radio-button__original-radio:focus-visible
      + .el-radio-button__inner
  ) {
    border-radius: var(--el-border-radius-base) 0 0 var(--el-border-radius-base);
  }

  :deep(
    .s-radio-box--button
      .el-radio-button:last-child
      .el-radio-button__original-radio:focus-visible
      + .el-radio-button__inner
  ) {
    border-radius: 0 var(--el-border-radius-base) var(--el-border-radius-base) 0;
  }

  :deep(
    .s-radio-box--button
      .el-radio-button:only-child
      .el-radio-button__original-radio:focus-visible
      + .el-radio-button__inner
  ) {
    outline: var(--el-border);
    outline-offset: 0;
    border-radius: var(--el-border-radius-base);
  }
}
</style>
