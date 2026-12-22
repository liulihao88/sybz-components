<script setup lang="ts">
import { computed, inject } from 'vue'
import { elPaginationKey } from 'element-plus'
import type { SybzComponentTheme } from '../../../types/component-props'
import SSelect from '@/components/select/src/index.vue'

const props = defineProps<{
  config: Record<string, any>
  theme: SybzComponentTheme
}>()
const pagination = inject(elPaginationKey, {})
const options = computed(() => props.config.pageSizes.map((value: number) => ({ value, label: `${value}条/页` })))
const changeSize = (value: unknown) => {
  if (pagination.disabled?.value || value === props.config.pageSize) return
  pagination.handleSizeChange?.(Number(value))
}
</script>

<template>
  <SSelect
    class="el-pagination__sizes s-table__page-size"
    :model-value="config.pageSize"
    :options="options"
    :size="config.small ? 'small' : config.size"
    :theme="theme"
    :disabled="pagination.disabled?.value"
    :clearable="false"
    :filterable="false"
    width="max-content"
    show-quick
    h="var(--s-table-pagination-control-height, var(--el-pagination-button-height))"
    :popper-class="config.popperClass"
    :popper-style="config.popperStyle"
    :teleported="config.teleported"
    :append-to="config.appendSizeTo"
    aria-label="每页条数"
    @change="changeSize"
  />
</template>
