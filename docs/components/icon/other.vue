<script setup lang="ts">
import { ref } from 'vue'

const iconProps = ref({
  spin: false,
  preview: false,
  link: false,
  href: '',
  br: '' as string | number,
})
</script>

<template>
  <s-flex gap="2" column>
    <s-radio
      v-model="iconProps.spin"
      :options="[false, true, 1000, 3000]"
      variant="button"
      size="small"
      title="spin：<s-text type='primary'>false</s-text> / true / 1000 / 3000（毫秒）"
    />
    <s-radio
      v-model="iconProps.preview"
      :options="[false, true]"
      variant="button"
      size="small"
      title="preview：<s-text type='primary'>false</s-text> / true"
    />
    <s-radio
      v-model="iconProps.link"
      :options="[false, true]"
      variant="button"
      size="small"
      title="link：<s-text type='primary'>false</s-text> / true"
    />
    <s-radio
      v-model="iconProps.href"
      :options="[
        { label: '无', value: '' },
        { label: '文档链接', value: 'https://www.baidu.com' },
      ]"
      variant="button"
      size="small"
      title="href：<s-text type='primary'>无</s-text> / 文档链接"
    />
    <s-radio
      v-model="iconProps.br"
      :options="[{ label: '无', value: '' }, 0, 8, 16, '50%']"
      variant="button"
      size="small"
      title="br：<s-text type='primary'>无</s-text> / 0 / 8 / 16 / 50%"
    />
    <s-icon icon="tabler:trash" type="danger" variant="solid" size="28" v-bind="iconProps" />
  </s-flex>
</template>
