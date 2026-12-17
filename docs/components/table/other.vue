<script setup lang="ts">
import { computed, ref } from 'vue'

const data = ref([
  { name: '张三', address: '北京市朝阳区', address2: '北京市朝阳区望京街道', status: 0 },
  {
    name: '李四',
    address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区',
    address2: '上海市浦东新区张江镇',
    status: 1,
  },
  { name: '王五', address: '河南省项城市', address2: '河南省周口市', status: 2 },
  { name: '赵六', address: '广东省深圳市南山区', address2: '广东省深圳市福田区', status: 0 },
])

const tableProps = ref({
  size: 'default',
  showPage: true,
  border: true,
  disabled: false,
  simple: true,
  sortable: true,
  showOverflowTooltip: true,
  stripe: true,
})
const fixed = ref<boolean | 'left'>(false)

const columns = computed(() => [
  {
    label: '名字',
    prop: 'name',
    width: 320,
    fixed: fixed.value,
  },
  {
    label: '地址',
    prop: 'address',
    sortable: false,
  },
  {
    label: '地址2',
    prop: 'address2',
  },
  {
    label: '状态',
    prop: 'status',
    width: 120,
    render: ({ row }) => ['关闭', '开启', '停用'][row.status] ?? '-',
  },
])
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="tableProps.size"
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    />
    <s-radio
      v-model="tableProps.showPage"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>showPage</s-tag> <s-tag type='info' mr='2'>显示分页</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="tableProps.stripe"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>stripe</s-tag> <s-tag type='info' mr='2'>显示斑马纹</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="fixed"
      :options="[
        { label: 'false', value: false },
        { label: 'left', value: 'left' },
      ]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>fixed</s-tag> <s-tag type='info' mr='2'>首列固定</s-tag> <s-text type='primary'>false</s-text> / left"
    />
    <s-radio
      v-model="tableProps.border"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>border</s-tag> <s-tag type='info' mr='2'>显示边框</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="tableProps.disabled"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>disabled</s-tag> <s-tag type='info' mr='2'>禁用分页和操作栏</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="tableProps.simple"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>simple</s-tag> <s-tag type='info' mr='2'>简洁样式</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="tableProps.sortable"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>sortable</s-tag> <s-tag type='info' mr='2'>数据列排序</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="tableProps.showOverflowTooltip"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>showOverflowTooltip</s-tag> <s-tag type='info' mr='2'>溢出显示提示</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-table :columns="columns" :data="data" v-bind="tableProps" w />
  </s-flex>
</template>

<style scoped lang="scss"></style>
