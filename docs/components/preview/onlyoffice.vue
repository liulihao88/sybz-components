<script setup lang="ts">
const src = '/sybz-components/img/物业管理服务项目招标文件（[350105]FJCC[GK]202500220260104004）.docx'
// 仅本地开发使用；与 Document Server 的 JWT_SECRET 保持一致
const onlyoffice = {
  documentServerUrl: 'http://localhost:38080',
  jwtSecret: 'X17nP@9qL#3mR&2v',
}
</script>

<template>
  <s-preview :src="src" type="word" h="420" :onlyoffice="onlyoffice" />
</template>
