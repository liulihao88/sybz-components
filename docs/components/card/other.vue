<script setup lang="ts">
import { ref } from 'vue'
const size = ref<string | number>('default')
const sizeOptions = ['large', 'default', 'small', 20, '2rem', 0]
const isMerge = ref(false)
const append = ref('')
</script>

<template>
  <div class="card-size-demo">
    <s-radio v-model="size" :options="sizeOptions" type="simple"></s-radio>
    <s-radio v-model="isMerge" type="boolean" title="是否合并" variant="button"></s-radio>
    <SCard :size="size" :merge-sections="isMerge">
      size 会控制 header、body、footer 的 padding。预设值之外的数字或 CSS 长度会通过 processWidth 转成可用样式。
      <template #header>
        <s-title title="自定义 padding"></s-title>
      </template>
      <template #footer>
        <el-button type="primary">确认</el-button>
      </template>
    </SCard>
    <s-radio
      v-model="append"
      :options="['', '草稿', '已发布']"
      type="simple"
      title="append（默认空字符串；可传任意字符串）"
    ></s-radio>
    <SCard title="服务概览" sub-title="实时数据" :append="append" extra="查看详情">
      <template #sub-title><s-tag type="success">实时数据</s-tag></template>
      卡片内容
    </SCard>
  </div>
</template>

<style scoped lang="scss">
.card-size-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
