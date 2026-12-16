<template>
  <div class="input-maxlength-demo">
    <s-flex gap="small" direction="column">
      <s-input v-model="customValue" width="520" title="自定义 maxlength 和 toast 文案" :maxlength="6" />
      <s-input v-model="hiddenToastValue" title="隐藏 toast 提示" width="520" :maxlength="8" hide-max-length-error />
    </s-flex>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const defaultValue = ref('')
const customValue = ref('')
const hiddenToastValue = ref('')
</script>

<style scoped lang="scss">
.input-maxlength-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
