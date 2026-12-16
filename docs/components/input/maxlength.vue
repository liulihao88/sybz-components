<template>
  <s-input v-model="customValue" width="520" title="maxlength：6，默认不限制；自动显示字数统计" :maxlength="6" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const customValue = ref('')
</script>
