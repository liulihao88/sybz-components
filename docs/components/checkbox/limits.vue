<script setup lang="ts">
import { ref } from 'vue'
const value = ref(['选项一', '选项二'])
const limitProps = ref({ min: 2, max: 3, variant: 'checkbox' })
</script>

<template>
  <s-flex column gap>
    <s-radio
      v-model="limitProps.min"
      :options="[0, 1, 2]"
      simple
      variant="button"
      size="small"
      title="min：最少数量，默认未设置"
    />
    <s-radio
      v-model="limitProps.max"
      :options="[2, 3, 4]"
      simple
      variant="button"
      size="small"
      title="max：最多数量，默认未设置"
    />
    <s-radio
      v-model="limitProps.variant"
      :options="['checkbox', 'button']"
      simple
      variant="button"
      size="small"
      title="variant：checkbox / button，默认 checkbox"
    />
    <s-checkbox v-model="value" v-bind="limitProps" type="simple" :options="['选项一', '选项二', '选项三', '选项四']" />
    <s-text>当前选中：{{ value.join('、') || '无' }}</s-text>
  </s-flex>
</template>
