<script setup lang="ts">
import { ref } from 'vue'

const value = ref(['选项一'])
const checkboxProps = ref({
  title: '可选项',
  required: false,
  content: '可以选择多个选项',
  showAll: true,
  size: 'default',
  variant: 'checkbox',
  border: false,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="checkboxProps.required"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>required</s-tag> <s-tag type='info' mr='2'>必填星号</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="checkboxProps.showAll"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>showAll</s-tag> <s-tag type='info' mr='2'>显示全选与反选</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="checkboxProps.size"
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    />
    <s-radio
      v-model="checkboxProps.variant"
      :options="['checkbox', 'button']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>variant</s-tag> <s-tag type='info' mr='2'>展示形式</s-tag> <s-text type='primary'>checkbox</s-text> / button"
    />
    <s-radio
      v-model="checkboxProps.border"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>border</s-tag> <s-tag type='info' mr='2'>边框优先于 variant</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-checkbox
      v-model="value"
      v-bind="checkboxProps"
      :options="['选项一', '选项二', '选项三', '选项四']"
      type="simple"
    />
  </s-flex>
</template>
