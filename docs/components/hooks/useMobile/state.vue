<script setup lang="ts">
import { useMobile } from '@/index.ts'

const { isMobile } = useMobile()
</script>

<template>
  <s-text>{{ isMobile ? '当前为移动端' : '当前为 PC 端' }}</s-text>
</template>
