<script setup lang="ts">
import { ref } from 'vue'

const buttonProps = ref({
  type: '',
  size: 'default',
  plain: false,
  round: false,
  circle: false,
  link: false,
  text: false,
  bg: '',
  color: '',
  dark: false,
  loading: false,
  disabled: false,
  copy: false,
})
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="buttonProps.type"
      :options="[{ label: '默认', value: '' }, 'primary', 'success', 'warning', 'danger', 'info']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>type</s-tag> <s-tag type='info' mr='2'>按钮类型</s-tag> <s-text type='primary'>''</s-text> / primary / success / warning / danger / info"
    />
    <s-radio
      v-model="buttonProps.size"
      :options="['mini', 'small', 'default', 'large']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
    />
    <s-radio
      v-model="buttonProps.plain"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>plain</s-tag> <s-tag type='info' mr='2'>朴素按钮</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.round"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>round</s-tag> <s-tag type='info' mr='2'>圆角按钮</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.circle"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>circle</s-tag> <s-tag type='info' mr='2'>圆形按钮</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.link"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>link</s-tag> <s-tag type='info' mr='2'>链接按钮</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.text"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>text</s-tag> <s-tag type='info' mr='2'>文字按钮</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.bg"
      :options="['', 'blue', '#e4393c']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>bg</s-tag> <s-tag type='info' mr='2'>文字按钮带背景</s-tag> blue / <s-text >e4393c</s-text> / <s-text type='primary'>''</s-text>"
    />
    <s-radio
      v-model="buttonProps.disabled"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>disabled</s-tag> <s-tag type='info' mr='2'>禁用</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.copy"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>copy</s-tag> <s-tag type='info' mr='2'>悬停显示复制入口</s-tag> true / 字符串 / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.color"
      :options="[{ label: '主题默认', value: '' }, '#626aef', '#e76f51']"
      variant="button"
      size="small"
      title="<s-tag mr='2'>color</s-tag> <s-tag type='info' mr='2'>自定义按钮色</s-tag> <s-text type='primary'>''</s-text> / #626aef / #e76f51"
    />
    <s-radio
      v-model="buttonProps.dark"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>dark</s-tag> <s-tag type='info' mr='2'>调整 color 的交互色</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-radio
      v-model="buttonProps.loading"
      type="boolean"
      variant="button"
      size="small"
      title="<s-tag mr='2'>loading</s-tag> <s-tag type='info' mr='2'>加载中禁用点击</s-tag> true / <s-text type='primary'>false</s-text>"
    />
    <s-button v-bind="buttonProps" icon="search">{{ buttonProps.circle ? '' : '按钮' }}</s-button>

    <el-button>halo</el-button>
  </s-flex>
</template>
