<script setup lang="ts">
import { ref } from 'vue'

const tagProps = ref({
  type: '',
  effect: 'light',
  size: 'default',
  tooltipAttrs: {
    placement: 'top',
    showAfter: 0,
  },
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="tagProps.type"
      :options="[{ label: '默认', value: '' }, 'primary', 'success', 'info', 'warning', 'danger']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>type</s-tag> <s-tag type='info' mr='2'>标签类型</s-tag> <s-text type='primary'>''</s-text> / primary / success / info / warning / danger"
    />
    <s-radio
      v-model="tagProps.effect"
      :options="['light', 'dark', 'plain']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>effect</s-tag> <s-tag type='info' mr='2'>标签主题</s-tag> <s-text type='primary'>light</s-text> / dark / plain"
    />
    <s-radio
      v-model="tagProps.size"
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>标签尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    />
    <s-radio
      v-model="tagProps.tooltipAttrs.placement"
      :options="['top', 'bottom']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>tooltipAttrs.placement</s-tag> <s-tag type='info' mr='2'>提示位置</s-tag> <s-text type='primary'>top</s-text> / bottom"
    />
    <s-radio
      v-model="tagProps.tooltipAttrs.showAfter"
      :options="[0, 500]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>tooltipAttrs.showAfter</s-tag> <s-tag type='info' mr='2'>延迟显示</s-tag> <s-text type='primary'>0</s-text> / 毫秒"
    />
    <s-tag width="120" v-bind="tagProps">这是一段需要悬停查看完整内容的标签文本</s-tag>
  </s-flex>
</template>
