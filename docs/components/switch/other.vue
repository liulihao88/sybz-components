<script setup lang="ts">
import { ref } from 'vue'
const value = ref(false)
const switchProps = ref({ title: '通知设置', required: false, text: '' })
const switchHeight = ref('')
</script>

<template>
  <s-radio
    v-model="switchProps.title"
    :options="['', '通知设置']"
    simple
    title="<s-tag mr='2'>title</s-tag> <s-tag type='info' mr='2'>左侧标题</s-tag> <s-text type='primary'>''</s-text> / 通知设置"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="switchProps.required"
    :options="[true, false]"
    simple
    title="<s-tag mr='2'>required</s-tag> <s-tag type='info' mr='2'>必填星号</s-tag> true / <s-text type='primary'>false</s-text>"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="switchProps.text"
    :options="[
      { label: '默认', value: '' },
      { label: '开', value: '开' },
    ]"
    simple
    title="<s-tag mr='2'>text</s-tag> <s-tag type='info' mr='2'>两侧统一文案</s-tag> <s-text type='primary'>''</s-text> / 开"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="switchHeight"
    :options="[
      { label: '默认', value: '' },
      { label: '24', value: '24' },
      { label: '32', value: '32' },
    ]"
    simple
    title="<s-tag mr='2'>height</s-tag> <s-tag type='info' mr='2'>轨道高度</s-tag> <s-text type='primary'>''</s-text> / 24 / 32"
    variant="button"
    size="small"
  />
  <s-switch v-model="value" v-bind="{ ...switchProps, ...(switchHeight ? { height: switchHeight } : {}) }" />
</template>
