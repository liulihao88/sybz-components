<script setup lang="ts">
import { withBase } from 'vitepress'

const src = withBase('/img/789022fe3e934097a1620c8835b7ac1a_templates.docx')
// 仅本地开发使用；与 Document Server 的 JWT_SECRET 保持一致
const documentServerUrl = 'http://localhost:38080'
const jwtSecret = 'X17nP@9qL#3mR&2v'
const callbackUrl = 'http://host.docker.internal:3999/callback'
const uploadUrl = 'http://localhost:3999/upload'
const proxyUrl = 'http://localhost:3999/proxy'
</script>

<template>
  <s-onlyoffice
    :src="src"
    name="招标文件模板.docx"
    h="700"
    :document-server-url="documentServerUrl"
    :jwt-secret="jwtSecret"
    :callback-url="callbackUrl"
    :upload-url="uploadUrl"
    :proxy-url="proxyUrl"
  />
</template>
