<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
const nestedVisible = ref(false)
const drawerVisible = ref(false)
const failConfirm = ref(false)
const logs = ref<{ id: number; text: string }[]>([])
let logId = 0

const log = (text: string) => {
  logs.value = [{ id: ++logId, text: `${new Date().toLocaleTimeString()} ${text}` }, ...logs.value].slice(0, 8)
}
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const confirm = async () => {
  log('confirm 开始')
  await delay(600)
  if (failConfirm.value) {
    log('confirm 抛错')
    throw new Error('测试 confirm 异常')
  }
  log('confirm 完成并关闭')
  visible.value = false
}
const cancel = async () => {
  log('cancel 开始')
  await delay(400)
  log('cancel 完成并关闭')
  visible.value = false
}
const handleError = (error: unknown, action: 'confirm' | 'cancel') => {
  log(`error(${action}): ${error instanceof Error ? error.message : String(error)}`)
}
</script>

<template>
  <div class="dialog-test">
    <s-flex gap wrap>
      <s-button type="primary" @click="visible = true">打开测试弹窗</s-button>
      <s-button @click="nestedVisible = true">直接打开嵌套弹窗</s-button>
      <s-button @click="drawerVisible = true">打开 drawer 测试</s-button>
    </s-flex>
    <div v-if="logs.length" class="dialog-test__log">
      <div v-for="(item, index) in logs" :key="`${index}-${item.id}`">{{ item.text }}</div>
    </div>
    <s-dialog
      v-model="visible"
      title="s-dialog 测试"
      extra="<s-tag type='success'>extra</s-tag>"
      footer-left="<s-text>footerLeft</s-text>"
      header-actions
      :confirm="confirm"
      :cancel="cancel"
      @error="handleError"
      @update:fullscreen="log(`update:fullscreen: ${$event}`)"
      @update:minimized="log(`update:minimized: ${$event}`)"
    >
      <s-flex direction="column" gap>
        <div v-if="logs.length" class="dialog-test__log dialog-test__log--inside">
          <div v-for="(item, index) in logs" :key="`inside-${index}-${item.id}`">{{ item.text }}</div>
        </div>
        <s-switch v-model="failConfirm" active-text="确认时抛错" />
        <s-text>打开嵌套弹窗后按 Enter，只应由最顶层弹窗处理。</s-text>
        <s-button @click="nestedVisible = true">打开嵌套弹窗</s-button>
      </s-flex>
    </s-dialog>
    <s-dialog v-model="nestedVisible" title="嵌套弹窗" :show-footer="false">
      <s-text>当前为最顶层弹窗；按 Enter 不应触发下层弹窗的 confirm。</s-text>
    </s-dialog>
    <s-dialog
      v-model="drawerVisible"
      title="drawer 测试"
      mode="drawer"
      extra="<s-tag type='success'>extra</s-tag>"
      footer-left="<s-text>footerLeft</s-text>"
    >
      <s-text>drawer 模式测试 extra 与 footerLeft。</s-text>
    </s-dialog>
  </div>
</template>

<style scoped>
.dialog-test__log {
  margin-top: 16px;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-regular);
  font-size: 12px;
  line-height: 1.8;
}
.dialog-test__log--inside {
  margin-top: 0;
}
</style>
