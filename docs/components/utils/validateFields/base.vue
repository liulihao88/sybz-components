<script setup lang="ts">
import { ref } from 'vue'
import { validate, validateFields } from '../../../../packages/utils/src/index'

const name = ref('')
const city = ref('')
const nameRef = ref()
const cityRef = ref()
const nameRules = [validate('required', { message: '请输入姓名' })]
const cityRules = [validate('change', { message: '请选择城市' })]

const submit = async () => {
  const valid = await validateFields([nameRef, cityRef])
  console.log('validateFields', valid)
}
</script>

<template>
  <s-flex gap="small" align="center">
    <s-input ref="nameRef" v-model="name" width="200" title="姓名" :rules="nameRules" />
    <s-select
      ref="cityRef"
      v-model="city"
      simple
      width="200"
      title="城市"
      :options="['北京', '上海', '广州']"
      :rules="cityRules"
    />
    <s-button size="small" @click="submit">一次校验</s-button>
  </s-flex>
</template>
