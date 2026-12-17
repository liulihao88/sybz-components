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
  variant: 'radio',
  border: false,
})
</script>

<template>
  <s-radio
    v-model="radioProps.required"
    :options="[true, false]"
    simple
    title="<s-tag mr='2'>required</s-tag> <s-tag type='info' mr='2'>必填星号</s-tag> true / <s-text type='primary'>false</s-text>"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.clearable"
    :options="[true, false]"
    simple
    title="<s-tag mr='2'>clearable</s-tag> <s-tag type='info' mr='2'>再次点击取消选中</s-tag> true / <s-text type='primary'>false</s-text>"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.valueOnClear"
    :options="['', '未选择']"
    simple
    title="<s-tag mr='2'>valueOnClear</s-tag> <s-tag type='info' mr='2'>清空后的值</s-tag> <s-text type='primary'>undefined</s-text> / 字符串 / 函数"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.size"
    :options="['mini', 'small', 'default', 'large']"
    simple
    title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.variant"
    :options="['radio', 'button']"
    simple
    title="<s-tag mr='2'>variant</s-tag> <s-tag type='info' mr='2'>展示形式</s-tag> <s-text type='primary'>radio</s-text> / button"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.border"
    :options="[true, false]"
    simple
    title="<s-tag mr='2'>border</s-tag> <s-tag type='info' mr='2'>边框优先于 variant</s-tag> true / <s-text type='primary'>false</s-text>"
    variant="button"
    size="small"
  />
  <s-radio v-model="value" v-bind="radioProps" :options="['是', '否']" type="simple" />
</template>
