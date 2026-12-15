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
    title="required：true / false，默认 false"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.clearable"
    :options="[true, false]"
    simple
    title="clearable：true / false，默认 false"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.valueOnClear"
    :options="['', '未选择']"
    simple
    title="valueOnClear：值 / 函数，默认 undefined"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.size"
    :options="['mini', 'small', 'default', 'large']"
    simple
    title="size：mini / small / default / large，默认 default"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.variant"
    :options="['radio', 'button']"
    simple
    title="variant：radio / button，默认 radio"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="radioProps.border"
    :options="[true, false]"
    simple
    title="border：true / false，默认 false"
    variant="button"
    size="small"
  />
  <s-radio v-model="value" v-bind="radioProps" :options="['是', '否']" type="simple" />
</template>
