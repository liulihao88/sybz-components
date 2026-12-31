<script setup lang="ts">
import { computed, ref } from 'vue'
import { previewOnlyofficeConfig } from './onlyofficeConfig'

const format = ref('pdf')
const mode = ref('inline')
const download = ref(true)
const fullscreen = ref(true)
const files: Record<string, string> = {
  pdf: '/sybz-components/img/发票 (1).pdf',
  word: '/sybz-components/img/物业管理服务项目招标文件（[350105]FJCC[GK]202500220260104004）.docx',
  excel: '/sybz-components/img/test.xlsx',
  ppt: '/sybz-components/img/test.pptx',
  txt: 'data:text/plain;charset=utf-8,%E8%BF%99%E6%98%AF%20TXT%20%E6%96%87%E4%BB%B6%E9%A2%84%E8%A7%88',
  md: '/sybz-components/img/语文一年级上册_单元课时知识点目录.md',
  csv: '/sybz-components/img/语文一年级上册_单元课时知识点目录.csv',
  tsv: '/sybz-components/img/语文一年级上册_单元课时知识点目录.tsv',
  image: '/sybz-components/img/hero.jpg',
  audio: '/sybz-components/img/preview-audio.m4a',
  video: '/sybz-components/img/preview-video.mp4',
  json: '/sybz-components/img/preview.json',
}
const src = computed(() => files[format.value])
</script>

<template>
  <s-flex direction="column" gap="16">
    <s-flex align="center" gap="16">
      <span>
        type：auto / txt / csv / tsv / pdf / md / word / excel / ppt / image / audio / video / json；默认 auto
      </span>
      <s-radio
        v-model="format"
        :options="['txt', 'csv', 'tsv', 'pdf', 'md', 'word', 'excel', 'ppt', 'image', 'audio', 'video', 'json']"
      />
    </s-flex>
    <s-flex align="center" gap="16">
      <span>mode：inline / dialog；默认 inline</span>
      <s-radio v-model="mode" :options="['inline', 'dialog']" />
    </s-flex>
    <s-flex align="center" gap="16">
      <span>download：true / false；默认 true</span>
      <s-radio v-model="download" :options="[true, false]" />
    </s-flex>
    <s-flex align="center" gap="16">
      <span>fullscreen：true / false；默认 true</span>
      <s-radio v-model="fullscreen" :options="[true, false]" />
    </s-flex>
    <s-preview
      :src="src"
      :type="format"
      :mode="mode"
      :download="download"
      :fullscreen="fullscreen"
      :onlyoffice="previewOnlyofficeConfig"
      h="420"
    >
      <s-button>打开预览</s-button>
    </s-preview>
  </s-flex>
</template>
