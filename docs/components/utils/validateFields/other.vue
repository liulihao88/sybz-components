<script setup lang="ts">
import { ref } from 'vue'
import { validate, validateFields } from '../../../../packages/utils/src/index'

const name = ref('')
const city = ref('')
const nameRef = ref()
const cityRef = ref()
const nameRules = [validate('required', { message: '请输入姓名' })]
const cityRules = [validate('change', { message: '请选择城市' })]

const submitCustom = async () => {
  await validateFields([nameRef, cityRef], { message: '请先补全信息' })
}

const submitSilent = async () => {
  const valid = await validateFields([nameRef, cityRef], { showMessage: false })
  console.log('showMessage: false', valid)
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
    <s-button size="small" @click="submitCustom">自定义提示</s-button>
    <s-button size="small" @click="submitSilent">不弹提示</s-button>
  </s-flex>
</template>
