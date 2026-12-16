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
  <s-flex gap column>
    <s-radio
      v-model="flexProps.column"
      size="small"
      variant="button"
      simple
      :options="[true, false]"
      title="<s-tag>column</s-tag> <s-tag type='info'>纵向排列</s-tag> true / <s-tag>false（默认）</s-tag>"
    ></s-radio>
    <s-radio
      v-model="flexProps.wrap"
      :options="['wrap', 'nowrap', 'wrap-reverse']"
      simple
      title="<s-tag>wrap</s-tag> <s-tag type='info'>换行方式</s-tag> wrap / <s-tag>nowrap（默认）</s-tag> / wrap-reverse"
      size="small"
      variant="button"
    ></s-radio>
    <s-radio
      v-model="flexProps.ac"
      :options="[true, false]"
      simple
      size="small"
      variant="button"
      title="<s-tag>ac</s-tag> <s-tag type='info'>交叉轴居中</s-tag> true / <s-tag>false（默认）</s-tag>"
    />
    <s-radio
      v-model="flexProps.jsb"
      :options="[true, false]"
      simple
      size="small"
      variant="button"
      title="<s-tag>jsb</s-tag> <s-tag type='info'>两端对齐</s-tag> true / <s-tag>false（默认）</s-tag>"
    />
  </s-flex>
  <s-flex h="100" v-bind="flexProps">
    <div>1</div>
    <div>2</div>
  </s-flex>
</template>
