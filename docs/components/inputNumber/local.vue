<script setup lang="ts">
import { ref } from 'vue'

const value = ref(50)
const stepValue = ref(100)

const applyQuickStep = (value: number | undefined) => {
  if (value === -1000001) {
    stepValue.value = Math.max(1, stepValue.value - 5)
    return
  }
  if (value === -1000003) {
    stepValue.value += 5
    return
  }
  stepValue.value = value ?? 1
}
</script>

<template>
  <s-flex gap="small" column>
    <s-input-number v-model="value" title="长按增减" :min="0" :max="100" :loop="false" />
    <s-input-number
      :model-value="stepValue"
      title="quickOptions 长按"
      :quick-options="[
        { label: '-5', value: -1000001 },
        { label: '+5', value: -1000003 },
      ]"
      @update:model-value="applyQuickStep"
    />
  </s-flex>
</template>
