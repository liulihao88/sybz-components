<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
const dialogProps = ref({
  dangerouslyUseHTMLString: true,
  append: '',
  extra: '',
  subTitle: '',
  footerLeft: '',
  bodyStyle: { padding: '' },
  size: 'default',
  headerGradient: false,
  headerActions: false,
  maximizeHeight: false,
  fullscreen: false,
})
</script>

<template>
  <s-button type="primary" @click="visible = true">打开弹框并实时调整</s-button>
  <s-dialog
    v-model="visible"
    v-bind="dialogProps"
    :body-style="{ ...dialogProps.bodyStyle }"
    title="常用 dialog <s-tag>标签</s-tag>"
    width="min(860px, calc(100vw - 32px))"
    :close-on-click-modal="false"
  >
    <s-flex gap="small" column>
      <s-radio
        v-model="dialogProps.maximizeHeight"
        type="boolean"
        variant="button"
        size="small"
        title="<s-tag mr='2'>maximizeHeight</s-tag> <s-tag type='info' mr='2'>最大化高度</s-tag> true / <s-text type='primary'>false</s-text>"
      />
      <s-radio
        v-model="dialogProps.fullscreen"
        type="boolean"
        variant="button"
        size="small"
        title="<s-tag mr='2'>fullscreen</s-tag> <s-tag type='info' mr='2'>全屏</s-tag> true / <s-text type='primary'>false</s-text>"
      />
      <s-radio
        v-model="dialogProps.dangerouslyUseHTMLString"
        type="boolean"
        variant="button"
        size="small"
        title="<s-tag mr='2'>dangerouslyUseHTMLString</s-tag> <s-tag type='info' mr='2'>解析 HTML 标签</s-tag> <s-text type='primary'>true</s-text> / false"
      />
      <s-radio
        v-model="dialogProps.append"
        :options="[{ label: '无', value: '' }, '草稿', { label: '组件标签', value: '附加 <s-tag>append</s-tag>' }]"
        variant="button"
        size="small"
        title="<s-tag mr='2'>append</s-tag> <s-tag type='info' mr='2'>标题追加</s-tag> <s-text type='primary'>空字符串</s-text> / 草稿 / 组件标签"
      />
      <s-radio
        v-model="dialogProps.extra"
        :options="[
          { label: '无', value: '' },
          { label: '标签', value: '<s-tag>extra</s-tag>' },
          { label: '按钮', value: '<s-button>操作</s-button>' },
        ]"
        variant="button"
        size="small"
        title="<s-tag mr='2'>extra</s-tag> <s-tag type='info' mr='2'>标题栏右侧内容</s-tag> <s-text type='primary'>空字符串</s-text> / 标签 / 按钮"
      />
      <s-radio
        v-model="dialogProps.footerLeft"
        :options="[
          { label: '无', value: '' },
          { label: '标签', value: '<s-tag>footerLeft</s-tag>' },
          { label: '按钮', value: '<s-button>辅助操作</s-button>' },
        ]"
        variant="button"
        size="small"
        title="<s-tag mr='2'>footerLeft</s-tag> <s-tag type='info' mr='2'>底栏左侧内容</s-tag> <s-text type='primary'>空字符串</s-text> / 标签 / 按钮"
      />
      <s-radio
        v-model="dialogProps.subTitle"
        :options="[
          { label: '无', value: '' },
          '草稿',
          { label: '组件标签', value: '<s-tag type=\'danger\'>subTitle</s-tag>' },
        ]"
        variant="button"
        size="small"
        title="<s-tag mr='2'>subTitle</s-tag> <s-tag type='info' mr='2'>副标题</s-tag> <s-text type='primary'>空字符串</s-text> / 草稿 / 组件标签"
      />
      <s-radio
        v-model="dialogProps.bodyStyle.padding"
        :options="[{ label: '主题默认', value: '' }, '0', '24px']"
        variant="button"
        size="small"
        title="<s-tag mr='2'>bodyStyle.padding</s-tag> <s-tag type='info' mr='2'>正文内边距</s-tag> <s-text type='primary'>主题间距</s-text> / 0 / 24px"
      />
      <s-radio
        v-model="dialogProps.size"
        :options="['mini', 'small', 'default', 'large']"
        variant="button"
        size="small"
        title="<s-tag mr='2'>size</s-tag> <s-tag type='info' mr='2'>尺寸，mini 按钮用 small</s-tag> mini / small / <s-text type='primary'>default</s-text> / large"
      />
      <s-radio
        v-model="dialogProps.headerGradient"
        type="boolean"
        variant="button"
        size="small"
        title="<s-tag mr='2'>headerGradient</s-tag> <s-tag type='info' mr='2'>渐变标题栏</s-tag> true / <s-text type='primary'>false</s-text>"
      />
      <s-radio
        v-model="dialogProps.headerActions"
        type="boolean"
        variant="button"
        size="small"
        title="<s-tag mr='2'>headerActions</s-tag> <s-tag type='info' mr='2'>关闭按钮左侧平铺最小化与全屏</s-tag> true / <s-text type='primary'>false</s-text>"
      />
    </s-flex>
  </s-dialog>
</template>
