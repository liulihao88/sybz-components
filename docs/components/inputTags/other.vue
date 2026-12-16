<script setup lang="ts">
import { ref } from 'vue'

const tags = ref<string[]>(['vue'])
const inputTagsProps = ref({
  splitRegExp: undefined as RegExp | string | false | undefined,
  allowDuplicate: false,
  max: 0,
  disabled: false,
  singleLine: true,
  clearable: true,
  tagAttrs: {
    type: 'primary',
    effect: 'light',
  },
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="inputTagsProps.splitRegExp"
      :options="[
        { label: '默认', value: undefined },
        { label: '仅逗号', value: /,/ },
        { label: '仅空白', value: /\s+/ },
        { label: '关闭', value: false },
      ]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>splitRegExp</s-tag> <s-tag type='info' mr='2'>分隔符</s-tag> <s-text type='primary'>/(?:,|，|、|;|；|\s)+/</s-text> / 正则 / false"
    />
    <s-radio
      v-model="inputTagsProps.allowDuplicate"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>allowDuplicate</s-tag> <s-tag type='info' mr='2'>允许重复</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="inputTagsProps.max"
      :options="[{ label: '不限制', value: 0 }, 2, 5]"
      variant="button"
      size="small"
      title="<s-tag mr='2'>max</s-tag> <s-tag type='info' mr='2'>最多标签数</s-tag> <s-text type='primary'>0</s-text> / 数字"
    />
    <s-radio
      v-model="inputTagsProps.disabled"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>disabled</s-tag> <s-tag type='info' mr='2'>禁用</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="inputTagsProps.singleLine"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>singleLine</s-tag> <s-tag type='info' mr='2'>单行显示</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="inputTagsProps.clearable"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>clearable</s-tag> <s-tag type='info' mr='2'>显示清空按钮</s-tag> <s-text type='primary'>true</s-text> / false"
    />
    <s-radio
      v-model="inputTagsProps.tagAttrs.type"
      :options="['primary', 'success', 'info', 'warning', 'danger']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>tagAttrs.type</s-tag> <s-tag type='info' mr='2'>标签类型</s-tag> <s-text type='primary'>primary</s-text> / success / info / warning / danger"
    />
    <s-radio
      v-model="inputTagsProps.tagAttrs.effect"
      :options="['light', 'dark', 'plain']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>tagAttrs.effect</s-tag> <s-tag type='info' mr='2'>标签主题</s-tag> <s-text type='primary'>light</s-text> / dark / plain"
    />
    <s-input-tags v-model="tags" v-bind="inputTagsProps" placeholder="输入后回车" style="max-width: 420px" />
  </s-flex>
</template>
