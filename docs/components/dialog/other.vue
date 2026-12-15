<script setup lang="ts">
import { ref, getCurrentInstance } from 'vue'
const { proxy } = getCurrentInstance()
function btnClick() {
  isShow.value = true
}
const a = ref(33)
const isShow = ref(false)
const confirmLoading = ref(false)
const htmlEnabled = ref(true)
const appendText = ref('附加 <s-tag>草稿</s-tag>')
const bodyPadding = ref('默认')
const headerGradient = ref(false)
const headerActions = ref(false)
async function cusConfirm() {
  console.log(`***** 点我作甚  10行 docs/examples/SDialog/usually.vue  15:06:26`)
  confirmLoading.value = true
  proxy.$toast('正在保存', 'i')
  await delay(2000)
  proxy.$toast('保存成功', { duration: 3000 })
  confirmLoading.value = false
  isShow.value = false
}
function delay(delay = 0, fn = () => {}) {
  return new Promise((resolve) =>
    setTimeout(() => {
      fn && fn()
      resolve()
    }, delay),
  )
}
</script>

<template>
  <s-radio
    v-model="htmlEnabled"
    :options="[true, false]"
    simple
    variant="button"
    size="small"
    title="dangerouslyUseHTMLString（默认 true）"
  />
  <s-radio
    v-model="appendText"
    :options="['', '草稿', '附加 <s-tag>草稿</s-tag>']"
    type="simple"
    title="append（默认空字符串）"
  />
  <s-radio
    v-model="bodyPadding"
    :options="['默认', '0', '24px']"
    type="simple"
    title="bodyStyle.padding（默认主题间距）"
  />
  <s-radio
    v-model="headerGradient"
    :options="[false, true]"
    simple
    variant="button"
    size="small"
    title="headerGradient（默认 false）"
  />
  <s-radio
    v-model="headerActions"
    :options="[false, true]"
    simple
    variant="button"
    size="small"
    title="headerActions（默认 false）"
  />
  <el-button type="danger" @click="btnClick">打开dialog</el-button>
  <s-dialog
    ref="dialogRef"
    v-model="isShow"
    :append="appendText"
    :body-style="bodyPadding === '默认' ? {} : { padding: bodyPadding }"
    sub-title="副标题 <s-tag type='success'>可用</s-tag>"
    title="常用 dialog <s-tag>标签</s-tag>"
    :dangerouslyUseHTMLString="htmlEnabled"
    :header-gradient="headerGradient"
    :header-actions="headerActions"
    append-to-body
    width="80%"
    :close-on-click-modal="false"
    :confirm-attrs="{
      loading: confirmLoading,
    }"
    confirm-text="保存"
    cancel-text="高级配置"
    :cancel-attrs="{
      type: 'primary',
      icon: 'el-icon-edit',
    }"
    @confirm="cusConfirm"
    @cancel="proxy.$toast('哈哈')"
  >
    <div v-for="(v, i) in 40" :key="i">
      <div>超长文本</div>
    </div>
  </s-dialog>
</template>

<style scoped lang="scss"></style>
