<script setup lang="ts">
import { ref } from 'vue'
const isShow = ref(false)
</script>

<template>
  <div>
    <s-button type="primary" @click="isShow = true">显示dialog</s-button>
    <s-dialog v-model="isShow" append="这是append" sub-title="这是tub-title">你好啊</s-dialog>
  </div>
</template>
