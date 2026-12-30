<script setup lang="ts">
import { ref } from 'vue'
const isShow = ref(false)
const isSubTitleShow = ref(false)
const isExtraShow = ref(false)
</script>

<template>
  <div>
    <s-button type="primary" @click="isShow = true">显示dialog</s-button>
    <s-dialog v-model="isShow" title="基础dialog" theme="shijingshan" sub-title="子">
      <template #headerIcon>
        <s-icon icon="plus" c="white"></s-icon>
      </template>
      <template #header>
        <s-flex gap align="center">
          这是header插槽, 默认icon还会保留
          <s-button icon="plus" type="danger" theme="shijingshan" :h="26" @click="console.log(123)">添加</s-button>
        </s-flex>
      </template>

      我是内容

      <template #footer>这是footer插槽</template>
    </s-dialog>
    <s-button @click="isSubTitleShow = true">显示副标题插槽</s-button>
    <s-dialog v-model="isSubTitleShow" title="副标题插槽" sub-title="属性内容 <s-tag type='success'>已完成</s-tag>">
      <template #sub-title>
        <s-tag type="success">已完成</s-tag>
        可以查看详情
      </template>
      弹窗内容
    </s-dialog>
    <s-button @click="isExtraShow = true">显示 extra / footerLeft 插槽</s-button>
    <s-dialog v-model="isExtraShow" title="extra / footerLeft 插槽" theme="shijingshan" header-actions>
      <template #extra>
        <s-button size="small" type="primary" theme="shijingshan">额外操作</s-button>
      </template>
      <template #footerLeft>
        <s-button size="small" theme="shijingshan">辅助操作</s-button>
      </template>
      弹窗内容
    </s-dialog>
  </div>
</template>
