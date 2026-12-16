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
    title="<s-tag>required</s-tag> <s-tag type='info'>必填星号</s-tag> true / <s-tag>false（默认）</s-tag>"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.clearable"
    :options="[true, false]"
    simple
    title="<s-tag>clearable</s-tag> <s-tag type='info'>再次点击取消选中</s-tag> true / <s-tag>false（默认）</s-tag>"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.valueOnClear"
    :options="['', '未选择']"
    simple
    title="<s-tag>valueOnClear</s-tag> <s-tag type='info'>清空后的值</s-tag> <s-tag>undefined（默认）</s-tag> / 字符串 / 函数"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.size"
    :options="['mini', 'small', 'default', 'large']"
    simple
    title="<s-tag>size</s-tag> <s-tag type='info'>尺寸</s-tag> mini / small / <s-tag>default（默认）</s-tag> / large"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.variant"
    :options="['radio', 'button']"
    simple
    title="<s-tag>variant</s-tag> <s-tag type='info'>展示形式</s-tag> <s-tag>radio（默认）</s-tag> / button"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.border"
    :options="[true, false]"
    simple
    title="<s-tag>border</s-tag> <s-tag type='info'>选项边框</s-tag> true / <s-tag>false（默认）</s-tag>"
    variant="button"
    size="small"
  />
  <s-radio v-model="value" v-bind="radioProps" :options="['是', '否']" type="simple" />
</template>
