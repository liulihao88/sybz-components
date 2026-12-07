<script setup lang="ts">
import { ref } from 'vue'
const isShow = ref(false)
</script>

<template>
  <div>
    <s-button type="primary" @click="isShow = true">显示dialog</s-button>
    <s-dialog v-model="isShow" :loading="true">
      <template #append>
        append="这是append"
        <s-button type="primary" h>按钮</s-button>
      </template>
    </s-dialog>
  </div>
</template>
