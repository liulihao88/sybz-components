<script setup lang="ts">
import { ref } from 'vue'

const value = ref(12)
const angle = ref(0)
const otherParams = ref({
  topTitle: '数量',
  title: '',
  disabled: false,
  quickPosition: 'left',
  loop: undefined,
})
const topTitleOptions = [
  { label: '不设置', value: '' },
  { label: '数量', value: '数量' },
  { label: '库存上限', value: '库存上限' },
]
const titleOptions = [
  { label: '不设置', value: '' },
  { label: '左侧标题：数量', value: '数量' },
]
const requiredValue = ref<number | undefined>()
const requiredInputNumberRef = ref()

const requiredRules = [{ required: true, trigger: ['blur', 'change'] }]

const validateRequiredInputNumber = () => {
  requiredInputNumberRef.value?.validate()
}
</script>

<template>
  <s-flex gap="small" direction="column" class="p-b-12">
    <s-radio v-model="otherParams.topTitle" :options="topTitleOptions" variant="button" title="top-title" />
    <s-radio v-model="otherParams.title" :options="titleOptions" variant="button" title="title" />
    <s-radio
      v-model="otherParams.disabled"
      :options="[
        { label: 'false', value: false },
        { label: 'true', value: true },
      ]"
      variant="button"
      title="disabled"
    />
    <s-radio
      v-model="otherParams.quickPosition"
      :options="['left', 'right', 'top', 'bottom']"
      variant="button"
      title="quickPosition"
    />
    <s-radio
      v-model="otherParams.loop"
      :options="[
        { label: 'undefined', value: undefined },
        { label: 'true', value: true },
        { label: 'false', value: false },
      ]"
      variant="button"
      title="loop"
    />
  </s-flex>
  <s-input-number
    v-model="value"
    :top-title="otherParams.topTitle"
    :title="otherParams.title"
    :disabled="otherParams.disabled"
    content="数量范围为 0-99"
    width="580"
    :quick-options="[1, 2, 3, 4, 5, 10, 20, { label: '82139', value: 89 }]"
    :quick-position="otherParams.quickPosition"
    :min="0"
    mb
    :max="99"
    :loop="otherParams.loop"
  />
  <s-flex gap="small">
    <s-input-number
      ref="requiredInputNumberRef"
      v-model="requiredValue"
      :rules="requiredRules"
      title="数量"
      width="260"
      :min="0"
      content="数量"
      :max="99"
      :loop="otherParams.loop"
    />
    <s-button size="small" @click="validateRequiredInputNumber">校验</s-button>
  </s-flex>
  <s-input-number
    v-model="angle"
    title="loop循环, 默认是根据min和max自动加的, 也可显示设置"
    mt
    :min="0"
    :max="359"
    :loop="otherParams.loop"
  />
  <s-input-number input-width="160" :quick-options="[1, 5, 10]" title="inputWidth：数字 / CSS 长度，默认自适应" />
</template>
