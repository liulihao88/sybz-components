<script setup>
import { computed, ref } from 'vue'

const selectedRows = ref([])
const actionCount = ref(0)

const data = [
  { id: 1, name: 'Andy', role: '前端开发', dept: '研发一部' },
  { id: 2, name: 'Bella', role: '测试工程师', dept: '质量保障部' },
  { id: 3, name: 'Chris', role: '产品经理', dept: '产品中心' },
]

const columns = [
  {
    label: '姓名',
    prop: 'name',
  },
  {
    label: '岗位',
    prop: 'role',
  },
  {
    label: '部门',
    prop: 'dept',
  },
  {
    label: '操作',
    btns: [{ content: '查看', handler: () => actionCount.value++ }],
  },
]

const selectedText = computed(() => {
  if (!selectedRows.value.length) return '--'
  return selectedRows.value.map((item) => item.name).join(', ')
})
</script>

<template>
  <s-flex column gap="small">
    <s-text>当前选中：{{ selectedText }}；操作次数：{{ actionCount }}</s-text>
    <s-table v-model="selectedRows" selection-type="multiple" :columns="columns" :data="data" :show-page="false" />
  </s-flex>
</template>
