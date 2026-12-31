<script setup lang="ts">
import { previewOnlyofficeConfig } from './onlyofficeConfig'

const src = '/sybz-components/img/物业管理服务项目招标文件（[350105]FJCC[GK]202500220260104004）.docx'
</script>

<template>
  <s-preview :src="src" type="word" h="420" :onlyoffice="previewOnlyofficeConfig" />
</template>
