<script setup lang="ts">
import { ref } from 'vue'

const iconProps = ref({
  spin: false,
  link: false,
  href: '',
  br: 12,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="iconProps.spin"
      :options="[false, true, 1000, 3000]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>spin</s-tag> <s-tag type='info' mr='2'>旋转</s-tag> <s-text type='primary'>false</s-text> / true / 毫秒数 / 对象"
    />
    <s-radio
      v-model="iconProps.link"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>link</s-tag> <s-tag type='info' mr='2'>链接悬浮色</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="iconProps.href"
      :options="[
        { label: '无', value: '' },
        { label: '文档链接', value: 'https://element-plus.org/zh-CN/component/icon.html' },
      ]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>href</s-tag> <s-tag type='info' mr='2'>点击跳转</s-tag> <s-text type='primary'>''</s-text> / URL"
    />
    <s-radio
      v-model="iconProps.br"
      :options="[12, 16, '50%']"
      variant="button"
      size="small"
      title="br：12 / 16 / 50%，默认由主题决定"
    />
    <s-flex gap="small">
      <s-icon icon="refresh" :spin="iconProps.spin" />
      <s-icon icon="delete" :link="iconProps.link" />
      <s-icon icon="delete" type="primary" :link="iconProps.link" />
      <s-icon icon="delete" type="danger" :link="iconProps.link" />
      <s-icon icon="top-right" :href="iconProps.href" target="_blank" :content="iconProps.href ? '打开图标文档' : ''" />
    </s-flex>
    <s-icon icon="tabler:trash" type="danger" variant="solid" :br="iconProps.br" />
  </s-flex>
</template>
