<script setup lang="ts">
import { ref } from 'vue'
const value = ref<string | undefined>('是')
const radioProps = ref({
  title: '是否启用',
  required: false,
  clearable: false,
  valueOnClear: '',
  content: '请选择是否启用该功能',
  size: 'default',
})
</script>

<template>
  <s-radio
    v-model="radioProps.valueOnClear"
    :options="['', '未选择']"
    simple
    variant="button"
    size="small"
    title="valueOnClear：值 / 函数，默认 undefined"
  />
  <s-radio
    v-model="radioProps.clearable"
    :options="[true, false]"
    simple
    variant="button"
    size="small"
    title="clearable"
    content="默认false, 可以取消选中"
  />
  <s-radio
    v-model="radioProps.required"
    :options="[true, false]"
    simple
    title="required"
    variant="button"
    size="small"
    :clearable="radioProps.clearable"
  />
  <s-radio
    v-model="value"
    v-bind="radioProps"
    :options="['是', '否']"
    simple
    content=""
    :clearable="radioProps.clearable"
  />
  <s-radio
    v-model="value"
    :options="['是', '否']"
    variant="button"
    size="small"
    :item-attrs="{ style: { width: '48px', padding: '4px 6px' } }"
    title="itemAttrs：每项属性，默认 {}"
  />
  <s-title>
    <s-radio
      v-model="radioProps.size"
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      title="size尺寸"
      size="small"
    ></s-radio>
    <s-radio :size="radioProps.size" type="boolean" ml variant="button"></s-radio>
  </s-title>
</template>
