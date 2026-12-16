<script setup lang="ts">
import { ref } from 'vue'

const warningProps = ref({
  type: 'primary',
  size: 'default',
  icon: true,
  dotted: false,
  dangerouslyUseHTMLString: true,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="warningProps.type"
      :options="['primary', 'success', 'info', 'warning', 'danger', 'simple']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>type</s-tag> <s-tag type='info' mr='2'>提示类型</s-tag> <s-text type='primary'>primary</s-text> / success / info / warning / danger / simple"
    />
    <s-radio
      v-model="warningProps.size"
      :options="['small', 'default']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> small / <s-text type='primary'>default</s-text>"
    />
    <s-radio
      v-model="warningProps.icon"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>icon</s-tag> <s-tag type='info' mr='2'>显示图标</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="warningProps.dotted"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>dotted</s-tag> <s-tag type='info' mr='2'>虚线边框</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="warningProps.dangerouslyUseHTMLString"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>dangerouslyUseHTMLString</s-tag> <s-tag type='info' mr='2'>解析 HTML</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-warning v-bind="warningProps" title="服务提示" content="这是 <code>HTML</code> 内容与 <mark>标记</mark>" />
    <s-warning
      title="iconAttrs"
      content="iconAttrs 默认 {}，icon 可直接传图标名称，iconAttrs.color 优先于图标 type"
      icon="mdi:alert-decagram"
      :icon-attrs="{ type: 'danger', color: 'warning' }"
    />
    <s-warning
      title="customStyle"
      content="customStyle 默认 {}，可自定义边框和间距"
      :custom-style="{ borderStyle: 'dotted', paddingLeft: '50px' }"
    />
  </s-flex>
</template>
