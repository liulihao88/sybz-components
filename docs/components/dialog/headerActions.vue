<script setup lang="ts">
import { ref } from 'vue'
const visible = ref(false)
const headerGradient = ref(false)
</script>
<template>
  <s-flex column gap>
    <s-radio
      v-model="headerGradient"
      :options="[true, false]"
      simple
      variant="button"
      size="small"
      title="headerGradient（默认 false）"
    />
    <s-button @click="visible = true">打开弹框，点击右上角 …</s-button>
  </s-flex>
  <s-dialog
    v-model="visible"
    title="原位最小化与全屏"
    header-actions
    :header-gradient="headerGradient"
    height="420"
    draggable
  >
    <p v-for="i in 15" :key="i">第 {{ i }} 行：可先滚动、编辑，再最小化恢复。</p>
  </s-dialog>
</template>
