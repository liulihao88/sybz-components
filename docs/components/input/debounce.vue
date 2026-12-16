<script setup lang="ts">
import { ref } from 'vue'

const keyword = ref('')
const debouncedKeyword = ref('')
const inputProps = ref({ debounce: 0 as boolean | number })
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="inputProps.debounce"
      :options="[0, false, true, 300, 600]"
      title="debounce：false / 0（立即）、true（500ms）或毫秒数，默认 0"
      variant="button"
      size="small"
    />
    <s-input
      v-model="keyword"
      v-bind="inputProps"
      width="320"
      placeholder="输入后观察即时值和防抖值"
      @debounced-input="debouncedKeyword = $event"
    />
    <div>v-model：{{ keyword }}</div>
    <div>debounced-input：{{ debouncedKeyword }}</div>
  </s-flex>
</template>
