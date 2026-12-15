<script setup lang="ts">
import { ref, watch } from 'vue'
import { docThemeOptions, docThemeState } from '@docs/.vitepress/theme/theme'

const theme = ref<(typeof docThemeOptions)[number]>(docThemeState.theme)

watch(
  () => docThemeState.theme,
  (value) => {
    theme.value = value
  },
)
</script>

<template>
  <s-radio v-model="theme" :options="docThemeOptions" variant="button" title="theme" class="p-b-10" mb />
  <s-flex gap="small" wrap>
    <div>
      <s-button :theme="theme" type="primary" icon="plus">主要按钮</s-button>
      <s-button :theme="theme" icon="search">次要按钮</s-button>
      <s-button :theme="theme" type="primary" disabled>禁用按钮</s-button>
    </div>
    <div>
      <s-button :theme="theme" type="success">成功</s-button>
      <s-button :theme="theme" type="warning">警告</s-button>
      <s-button :theme="theme" type="danger">危险</s-button>
      <s-button :theme="theme" type="info">信息</s-button>
    </div>
    <div>
      <s-button :theme="theme" type="primary" ghost>幽灵按钮</s-button>
      <s-button :theme="theme" variant="outline">描边变体</s-button>
      <s-button :theme="theme" variant="gradient" type="primary">渐变变体</s-button>
      <s-button :theme="theme" link>链接按钮</s-button>
    </div>
    <div>
      <s-button :theme="theme" type="primary" size="small">小尺寸</s-button>
      <s-button :theme="theme" type="primary">默认尺寸</s-button>
      <s-button :theme="theme" type="primary" size="large">大尺寸</s-button>
    </div>
  </s-flex>
</template>

<style scoped></style>
