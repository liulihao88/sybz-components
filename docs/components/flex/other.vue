<script setup lang="ts">
import { ref } from 'vue'

const flexProps = ref({
  column: false,
  wrap: 'nowrap',
  ac: true,
  jsb: true,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="flexProps.column"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>column</s-tag> <s-tag type='info' mr='2'>纵向排列</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="flexProps.wrap"
      :options="['wrap', 'nowrap', 'wrap-reverse']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>wrap</s-tag> <s-tag type='info' mr='2'>换行方式</s-tag> wrap / <s-text type='primary'>nowrap</s-text> / wrap-reverse"
    />
    <s-radio
      v-model="flexProps.ac"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>ac</s-tag> <s-tag type='info' mr='2'>交叉轴居中</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="flexProps.jsb"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>jsb</s-tag> <s-tag type='info' mr='2'>两端对齐</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-flex h="100" v-bind="flexProps">
      <s-text bg="red" c="white">1</s-text>
      <s-text bg="green" c="white">2</s-text>
      <s-text bg="blue" c="white">3</s-text>
    </s-flex>
  </s-flex>
</template>
