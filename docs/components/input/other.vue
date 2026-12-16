<script setup lang="ts">
import { ref } from 'vue'

const input = ref('示例内容')
const inputProps = ref({
  clearable: true,
  size: '',
  disabled: false,
  prepend: '',
  prefix: '',
  suffix: '',
  append: '',
  topTitle: '',
  required: false,
  height: undefined as number | undefined,
  inputAttrs: {
    width: 320 as string | number,
    type: 'text',
    maxlength: 12,
  },
})
const validationInput = ref('')
const validationInputRef = ref()
const validationProps = ref({ errorMode: 'inline' as 'inline' | 'toast' })
const rules = [{ required: true, message: '请输入名称', trigger: [] }]
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="inputProps.clearable"
      type="boolean"
      title="clearable：true / false，默认 true"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.size"
      :options="[{ label: '继承全局', value: '' }, 'small', 'default', 'large']"
      title="size：'' / small / default / large，默认 ''"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.disabled"
      type="boolean"
      title="disabled：true / false，默认 false"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.prepend"
      :options="[{ label: '无', value: '' }, '%', 'https://', 0]"
      title="prepend：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.prefix"
      :options="[{ label: '无', value: '' }, '￥', '$', 0]"
      title="prefix：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.suffix"
      :options="[{ label: '无', value: '' }, '%', '元', 0]"
      title="suffix：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.append"
      :options="[{ label: '无', value: '' }, '%', '.com', 0]"
      title="append：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.topTitle"
      :options="[{ label: '无', value: '' }, '名称', '费率']"
      title="topTitle：字符串，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.required"
      type="boolean"
      title="required：true / false，默认 false"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.height"
      :options="[{ label: '默认', value: undefined }, 32, 48, 80]"
      title="height：数字 / CSS 长度，默认未设置"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.inputAttrs.width"
      :options="[160, 320, 500, '50%']"
      title="inputAttrs.width：数字 / CSS 长度，默认自适应"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.inputAttrs.type"
      :options="['text', 'password', 'textarea']"
      title="inputAttrs.type：text / password / textarea，默认 text"
      variant="button"
      size="small"
    />
    <s-input v-model="input" v-bind="inputProps" :quick-options="['全部', '待处理', '已完成']" />
    <s-radio
      v-model="validationProps.errorMode"
      :options="['inline', 'toast']"
      title="errorMode：inline / toast，默认 inline；rules.trigger=[] 时仅手动校验"
      variant="button"
      size="small"
    />
    <s-flex gap="small">
      <s-input
        ref="validationInputRef"
        v-model="validationInput"
        v-bind="validationProps"
        :rules="rules"
        width="240"
        placeholder="请输入名称"
      />
      <s-button size="small" @click="validationInputRef?.validate()">校验</s-button>
    </s-flex>
  </s-flex>
</template>
