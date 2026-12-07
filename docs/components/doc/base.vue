<script setup lang="ts">
import { withBase } from 'vitepress'

const src = withBase('/img/789022fe3e934097a1620c8835b7ac1a_templates.docx')
</script>

<template>
  <s-doc :src="src" h="700" />
</template>
