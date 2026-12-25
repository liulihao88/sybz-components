<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import SDocumentPreview from '@/components/documentPreview/src/index.vue'
import type { PreviewOnlyofficeConfig } from './types'

const SOnlyoffice = defineAsyncComponent(() => import('@/components/onlyoffice/src/index.vue'))

const props = withDefaults(
  defineProps<{
    src: string
    name?: string
    onlyoffice?: boolean | PreviewOnlyofficeConfig
    height?: string | number | boolean
  }>(),
  { onlyoffice: true, height: '100%' },
)

const onlyofficeConfig = computed<PreviewOnlyofficeConfig>(() =>
  props.onlyoffice && typeof props.onlyoffice === 'object' ? props.onlyoffice : {},
)
const onlyofficeFailed = ref(false)
const useOnlyoffice = computed(() => props.onlyoffice !== false && !onlyofficeFailed.value)

watch([() => props.src, () => props.onlyoffice], () => {
  onlyofficeFailed.value = false
})
</script>

<template>
  <s-onlyoffice
    v-if="useOnlyoffice"
    :src="src"
    :name="name"
    :editable="false"
    :document-server-url="onlyofficeConfig.documentServerUrl"
    :jwt-secret="onlyofficeConfig.jwtSecret"
    :token="onlyofficeConfig.token"
    :server-host="onlyofficeConfig.serverHost"
    :lang="onlyofficeConfig.lang"
    :h="height"
    @error="onlyofficeFailed = true"
  />
  <s-document-preview v-else :src="src" type="word" :h="height" :download="false" />
</template>
