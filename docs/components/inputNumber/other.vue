<script setup lang="ts">
import { ref } from 'vue'

const value = ref(12)
const requiredValue = ref<number | undefined>()
const requiredInputNumberRef = ref()
const requiredRules = [{ required: true, trigger: ['blur', 'change'] }]
const validateRequiredInputNumber = () => {
  requiredInputNumberRef.value?.validate()
}

const inputNumberProps = ref({
  topTitle: '数量',
  title: '',
  disabled: false,
  quickPosition: 'left',
  loop: undefined as boolean | undefined,
  inputWidth: '' as string | number,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="inputNumberProps.topTitle"
      :options="[{ label: '不设置', value: '' }, '数量', '库存上限']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>topTitle</s-tag> <s-tag type='info' mr='2'>上边框标题</s-tag> <s-text type='primary'>''</s-text> / 文本"
    />
    <s-radio
      v-model="inputNumberProps.title"
      :options="[{ label: '不设置', value: '' }, '数量']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>title</s-tag> <s-tag type='info' mr='2'>左侧标题</s-tag> <s-text type='primary'>''</s-text> / 文本"
    />
    <s-radio
      v-model="inputNumberProps.disabled"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>disabled</s-tag> <s-tag type='info' mr='2'>禁用</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="inputNumberProps.quickPosition"
      :options="['left', 'right', 'top', 'bottom']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>quickPosition</s-tag> <s-tag type='info' mr='2'>快捷选项位置</s-tag> <s-text type='primary'>left</s-text> / right / top / bottom"
    />
    <s-radio
      v-model="inputNumberProps.loop"
      :options="[{ label: 'undefined', value: undefined }, true, false]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>loop</s-tag> <s-tag type='info' mr='2'>到达边界后循环</s-tag> true / false / <s-text type='primary'>undefined</s-text>"
    />
    <s-radio
      v-model="inputNumberProps.inputWidth"
      :options="[{ label: '自适应', value: '' }, 160, 240]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>inputWidth</s-tag> <s-tag type='info' mr='2'>输入区宽度</s-tag> <s-text type='primary'>自适应</s-text> / 数值 / CSS 长度"
    />
    <s-input-number
      v-model="value"
      v-bind="inputNumberProps"
      content="数量范围为 0-99"
      width="580"
      :quick-options="[1, 2, 3, 4, 5, 10, 20, { label: '82139', value: 89 }]"
      :min="0"
      :max="99"
    />
    <s-flex gap="small">
      <s-input-number
        ref="requiredInputNumberRef"
        v-model="requiredValue"
        :rules="requiredRules"
        title="数量"
        width="260"
        content="rules：required 校验（默认 []）"
        :min="0"
        :max="99"
      />
      <s-button size="small" @click="validateRequiredInputNumber">校验</s-button>
    </s-flex>
  </s-flex>
</template>
