<script setup lang="ts">
import { ref } from 'vue'
const lists = [
  { label: '新增', value: 'plus' },
  { label: '删除', value: 'delete' },
  { label: '搜索', value: 'search' },
  { label: '查看', value: 'view' },
  { label: '编辑', value: 'edit' },
  { label: '等待', value: 'loading' },
  { label: '下载', value: 'download' },
  { label: '正确', value: 'check' },
  { label: '关闭', value: 'close' },
  { label: '圆环关闭', value: 'circle-close' },
  { label: '更多', value: 'more' },
  { label: '刷新', value: 'refresh' },
  { label: '右箭头', value: 'arrow-right' },
  { label: '放大', value: 'zoom-in' },
  { label: '缩小', value: 'zoom-out' },
  { label: '锁定', value: 'lock' },
  { label: '未锁定', value: 'unlock' },
]
const link = ref(false)
const spinProps = ref({ spin: false as boolean | number })
</script>

<template>
  <s-radio
    v-model="spinProps.spin"
    :options="[false, true, 1000, 3000]"
    simple
    size="small"
    variant="button"
    title="spin：boolean / 毫秒数 / 对象，默认 false；true 为 2000ms"
  />
  <s-icon icon="Refresh" v-bind="spinProps" />
  <s-icon icon="Loading" :spin="{ duration: 1500, direction: 'reverse', timingFunction: 'linear' }" />
  <div>
    <s-radio
      v-model="link"
      :options="[
        { label: 'false', value: false },
        { label: 'true', value: true },
      ]"
      variant="button"
      title="link"
    />
    <div class="f-st-ct m-y-10">
      <s-icon icon="delete" :link="link" />
      <s-icon icon="delete" type="primary" :link="link" />
      <s-icon icon="delete" type="danger" :link="link" />
      <s-icon
        icon="top-right"
        href="https://element-plus.org/zh-CN/component/icon.html"
        target="_blank"
        content="打开图标文档"
      />
    </div>
    <sWrapper :column="3">
      <div v-for="(v, i) in lists" :key="i">
        <div class="f-st-ct">
          <div class="m-r-8">{{ v.label }} ({{ v.value }}) -></div>
          <s-icon :icon="v.value" color="var(--blue)"></s-icon>
        </div>
      </div>
    </sWrapper>
  </div>
</template>
