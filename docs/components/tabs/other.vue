<script setup lang="ts">
import { ref } from 'vue'

const navList = [
  { label: '系统服务参数设置', value: 'sys' },
  { label: '基础服务参数设置基础服务参数设置', value: 'base' },
  { label: '高级定时任务', value: 'task' },
]
const tabsProps = ref({
  type: '' as '' | 'capsule' | 'capsule-theme' | 'card' | 'border-card',
  stretch: false,
  size: 'default' as 'mini' | 'small' | 'default' | 'large',
  extra: '',
})
const value = ref('sys')
</script>

<template>
  <s-flex direction="column" gap="small">
    <s-radio
      v-model="tabsProps.type"
      :options="['', 'capsule', 'capsule-theme', 'card', 'border-card']"
      simple
      title="<s-tag mr='2'>type</s-tag> <s-tag type='info' mr='2'>标签类型</s-tag> <s-text type='primary'>''</s-text> / capsule / capsule-theme / card / border-card"
      size="small"
      variant="button"
    />
    <s-radio
      v-model="tabsProps.stretch"
      :options="[false, true]"
      simple
      title="<s-tag mr='2'>stretch</s-tag> <s-tag type='info' mr='2'>标签撑满宽度</s-tag> <s-text type='primary'>false</s-text> / true"
      size="small"
      variant="button"
    />
    <s-radio
      v-model="tabsProps.size"
      :options="['mini', 'small', 'default', 'large']"
      simple
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>标签尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
      size="small"
      variant="button"
    />
    <s-radio
      v-model="tabsProps.extra"
      :options="['', '右侧说明']"
      simple
      title="<s-tag mr='2'>extra</s-tag> <s-tag type='info' mr='2'>头部右侧内容</s-tag> <s-text type='primary'>未设置</s-text> / 右侧说明"
      size="small"
      variant="button"
    />
    <s-tabs v-model="value" :options="navList" v-bind="tabsProps">
      <template #sys>系统服务</template>
      <template #base>基础服务</template>
      <template #task>高级定时</template>
    </s-tabs>
  </s-flex>
</template>
