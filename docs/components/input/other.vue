<template>
  <s-flex gap="small" direction="column">
    <s-radio
      v-model="inputProps.prepend"
      :options="[{ label: '无', value: '' }, '%', 'https://', 0]"
      simple
      title="prepend：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.prefix"
      :options="[{ label: '无', value: '' }, '￥', '$', 0]"
      simple
      title="prefix：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-title title="top-title">
      <s-flex gap>
        <s-input v-model="maxValue" top-title="X 最大值最大" />
        <s-input v-model="maxValue" top-title="X 最大值最大" disabled />
        <s-input v-model="maxValue" top-title="费率" prepend="折扣" append="%" />
      </s-flex>
    </s-title>
    <s-radio
      v-model="inputProps.suffix"
      :options="[{ label: '无', value: '' }, '%', '元', 0]"
      simple
      title="suffix：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-radio
      v-model="inputProps.append"
      :options="[{ label: '无', value: '' }, '%', '.com', 0]"
      simple
      title="append：字符串 / 数字，默认空字符串"
      variant="button"
      size="small"
    />
    <s-input v-model="affixInput" v-bind="inputProps" width="320" placeholder="同名插槽优先于属性" />
    <s-radio v-model="required" :options="[true, false]" simple title="required" variant="button" size="small" />
    <div>debounce（可选 false / true（500ms）/ 300 / 600；默认 0）：</div>
    <s-radio v-model="debounce" :options="[false, true, 300, 600]" />
    <s-input
      v-model="keyword"
      width="320"
      placeholder="输入后观察即时值和防抖事件"
      :debounce="debounce"
      @debounced-input="changeInput"
    />
    <div>v-model（即时）：{{ keyword }}</div>
    <div>debounced-input（用于请求）：{{ requestedKeyword }}</div>
    <s-input
      v-model="quickInput"
      width="320"
      :quick-options="['全部', '待处理', '已完成']"
      placeholder="quickOptions"
    />
    <s-input
      v-model="input"
      title="密码框"
      style="width: 240px"
      type="password"
      placeholder="Please input password"
      show-password
    />
    <s-input v-model="input" title="名字" width="320" placeholder="请输入名字" />
    <s-input v-model="input" type="textarea" :autosize="{ minRows: 2, maxRows: 8 }" />
    <s-input v-model="input" width="240" height="48" title="height: 48" :required="required" placeholder="height: 48" />
    <s-flex gap="small" mb="16">
      <s-input
        ref="requiredInputRef"
        v-model="requiredInput"
        :rules="requiredRules"
        width="240"
        placeholder="请输入名称"
        content="rules（写法同 s-form，required: true 显示星号；trigger 默认 ['blur', 'change']）："
      />
      <s-button size="small" @click="validateRequiredInput">校验</s-button>
    </s-flex>
    <s-flex gap="small">
      <s-input
        ref="toastInputRef"
        v-model="toastInput"
        :rules="manualRules"
        error-mode="toast"
        width="240"
        content="error-mode（inline 默认 / toast），rules 的 trigger: [] 表示只在点击校验时提示："
        placeholder="toast 模式"
      />
      <s-button size="small" @click="validateToastInput">校验</s-button>
    </s-flex>
  </s-flex>
  <s-flex gap="small" column>
    <s-radio
      v-model="innerInputAttrs.width"
      :options="[160, 320, 500, '50%']"
      simple
      variant="button"
      size="small"
      title="inputAttrs.width：数字 / CSS 长度，默认自适应"
    />
    <s-radio
      v-model="innerInputAttrs.type"
      :options="['text', 'password', 'textarea']"
      simple
      variant="button"
      size="small"
      title="inputAttrs.type：同 el-input，默认 text"
    />
    <s-radio
      v-model="innerInputAttrs.disabled"
      :options="[false, true]"
      simple
      variant="button"
      size="small"
      title="inputAttrs.disabled：false / true，默认 false"
    />
    <s-input
      v-model="attrsInput"
      :input-attrs="innerInputAttrs"
      :quick-options="[1, 5, 10, 15, 20, 25, 30]"
      title="inputAttrs（默认 {}，内部属性优先）"
    />
  </s-flex>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const attrsInput = ref('')
const maxValue = ref('25.66736')
const innerInputAttrs = ref({
  width: 500 as string | number,
  type: 'text',
  disabled: false,
  placeholder: '最多输入 12 个字',
  maxlength: 12,
  showWordLimit: true,
})
const affixInput = ref('')
const inputProps = ref({
  prepend: '%',
  prefix: '',
  suffix: '',
  append: '',
})
const required = ref(false)
const input = ref('')
const quickInput = ref('')
const keyword = ref('')
const requestedKeyword = ref('')
const debounce = ref<boolean | number>(0)
const requiredInput = ref('')
const requiredInputRef = ref()
const toastInput = ref('')
const toastInputRef = ref()
const requiredRules = [{ required: true, message: '请输入名称', trigger: ['blur', 'change'] }]
const manualRules = [{ required: true, message: '请输入名称', trigger: [] }]

const changeInput = (value: string) => {
  console.log('changeInput', value)
}

const validateRequiredInput = () => {
  requiredInputRef.value?.validate()
}

const validateToastInput = () => {
  toastInputRef.value?.validate()
}
</script>
