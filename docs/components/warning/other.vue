<script setup lang="ts">
import { ref } from 'vue'
import { $toast } from '@sybz-components/utils'
$toast('123 <s-tag>哈哈</s-tag>', { duration: 0 })

const warningProps = ref({
  type: 'primary',
  size: 'default',
  extra: '',
  icon: true as boolean | string,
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
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    />
    <s-radio
      v-model="warningProps.extra"
      :options="[{ label: '无', value: '' }, '补充说明', { label: '组件标签', value: '附加 <s-tag>extra</s-tag>' }]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>extra</s-tag> <s-tag type='info' mr='2'>标题右侧内容</s-tag> <s-text type='primary'>''</s-text> / 文本 / 组件标签"
    />
    <s-radio
      v-model="warningProps.icon"
      :options="[true, false, 'mdi:ab-testing', 'tabler:home']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>icon</s-tag> <s-tag type='info' mr='2'>图标</s-tag> <s-text type='primary'>true</s-text> / false / 图标名称 / 组件"
    />
    <s-radio
      v-model="warningProps.dangerouslyUseHTMLString"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>dangerouslyUseHTMLString</s-tag> <s-tag type='info' mr='2'>解析富文本</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-warning
      v-bind="warningProps"
      title="服务提示 <s-tag type='success'>新</s-tag>"
      content="这是 <s-tag h>HTML</s-tag> 内容与 <mark>标记</mark>"
    />
    <div>
      这是
      <s-tag>HTML</s-tag>
      内容与
      <mark>标记</mark>
    </div>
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
