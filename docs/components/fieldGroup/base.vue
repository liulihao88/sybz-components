<script setup lang="ts">
import { ref } from 'vue'
import { validate } from '../../../packages/utils/src/index'

const name = ref('')
const city = ref('')
const groupRef = ref()
const nameRules = [validate('required', { message: '请输入姓名' })]
const cityRules = [validate('change', { message: '请选择城市' })]

const submit = async () => {
  try {
    await groupRef.value?.validate()
    console.log('校验通过')
  } catch (status) {
    console.log('校验失败', status)
  }
}

const clear = () => {
  groupRef.value?.clearValidate()
}
</script>

<template>
  <s-flex gap="small" align="center">
    <s-field-group ref="groupRef">
      <s-input v-model="name" width="180" title="姓名" :rules="nameRules" />
      <s-select v-model="city" simple width="180" title="城市" :options="['北京', '上海', '广州']" :rules="cityRules" />
    </s-field-group>
    <s-button size="small" @click="submit">校验</s-button>
    <s-button size="small" @click="clear">清除校验</s-button>
  </s-flex>
</template>
