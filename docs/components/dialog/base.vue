<script setup lang="ts">
import { ref } from 'vue'
const isShow = ref(false)
</script>

<template>
  <div>
    <s-button type="primary" @click="isShow = true">显示dialog</s-button>
    <s-dialog
      v-model="isShow"
      append="我是个好人 <s-tag h>我好我好我好我好我好我好</s-tag> 你不是个好人"
      title="我是个好人 <s-tag h>我好我好我好我好我好我好</s-tag> 你不是个好人"
      sub-title="我是个好人 <s-tag h type='danger'>我好我好我好我好我好我好</s-tag> 你不是个好人"
    >
      <!-- <template #append>
        append="这是append"
        <s-button type="primary" h>按钮</s-button>
      </template> -->
      你好啊
    </s-dialog>
  </div>
</template>
