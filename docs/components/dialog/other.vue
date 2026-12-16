<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
const dialogProps = ref({
  dangerouslyUseHTMLString: true,
  append: '',
  subTitle: '',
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
        title="maximizeHeight：true / false，默认 false；全屏时以 fullscreen 为准"
      />
      <s-radio
        v-model="dialogProps.fullscreen"
        type="boolean"
        variant="button"
        size="small"
        title="fullscreen：true / false，默认 false"
      />
      <s-radio
        v-model="dialogProps.dangerouslyUseHTMLString"
        type="boolean"
        variant="button"
        size="small"
        title="dangerouslyUseHTMLString：true / false，默认 true"
      />
      <s-radio
        v-model="dialogProps.append"
        :options="[{ label: '无', value: '' }, '草稿', { label: '组件标签', value: '附加 <s-tag>append</s-tag>' }]"
        variant="button"
        size="small"
        title="append：字符串 / 组件标签，默认空字符串"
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
        title="subTitle：字符串 / 组件标签，默认空字符串"
      />
      <s-radio
        v-model="dialogProps.bodyStyle.padding"
        :options="[{ label: '主题默认', value: '' }, '0', '24px']"
        variant="button"
        size="small"
        title="bodyStyle.padding：CSS 长度，默认主题间距"
      />
      <s-radio
        v-model="dialogProps.size"
        :options="['mini', 'small', 'default', 'large']"
        variant="button"
        size="small"
        title="size：mini / small / default / large，默认 default；mini 底部按钮使用 small"
      />
      <s-radio
        v-model="dialogProps.headerGradient"
        type="boolean"
        variant="button"
        size="small"
        title="headerGradient：true / false，默认 false"
      />
      <s-radio
        v-model="dialogProps.headerActions"
        type="boolean"
        variant="button"
        size="small"
        title="headerActions：true / false，默认 false"
      />
    </s-flex>
  </s-dialog>
</template>
