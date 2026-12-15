<script setup lang="ts">
import { ref } from 'vue'
const value = ref(['选项一'])
const checkboxProps = ref({
  title: '可选项',
  required: false,
  content: '可以选择多个选项',
  showAll: true,
  size: 'default',
  variant: 'checkbox',
  border: false,
})
</script>

<template>
  <s-radio
    v-model="checkboxProps.required"
    :options="[true, false]"
    simple
    title="required：true / false，默认 false"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="checkboxProps.showAll"
    :options="[true, false]"
    simple
    title="showAll：true / false，默认 true"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="checkboxProps.size"
    :options="['small', 'default', 'large']"
    simple
    title="size：small / default / large，默认 default"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="checkboxProps.variant"
    :options="['checkbox', 'button']"
    simple
    title="variant：checkbox / button，默认 checkbox"
    variant="button"
    size="small"
  />
  <s-radio
    v-model="checkboxProps.border"
    :options="[true, false]"
    simple
    title="border：true / false，默认 false"
    variant="button"
    size="small"
  />
  <s-checkbox
    v-model="value"
    v-bind="checkboxProps"
    :options="['选项一', '选项二', '选项三', '选项四']"
    type="simple"
    :max="3"
    :min="1"
  />
</template>
