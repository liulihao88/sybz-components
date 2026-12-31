<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import SDocumentPreview from '@/components/documentPreview/src/index.vue'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { PreviewOfficeType, PreviewOnlyofficeConfig } from './types'

const SOnlyoffice = defineAsyncComponent(() => import('@/components/onlyoffice/src/index.vue'))

const props = withDefaults(
  defineProps<{
    src: string
    name?: string
    type?: PreviewOfficeType
    onlyoffice?: boolean | PreviewOnlyofficeConfig
  }>(),
  { type: 'word', onlyoffice: true },
)
const { style } = useStyleProps()

const onlyofficeConfig = computed<PreviewOnlyofficeConfig>(() =>
  props.onlyoffice && typeof props.onlyoffice === 'object' ? props.onlyoffice : {},
)
const onlyofficeFailed = ref(false)
const useOnlyoffice = computed(() => props.onlyoffice !== false && !onlyofficeFailed.value)
const fallbackType = computed(() => (props.type === 'ppt' ? 'auto' : props.type))

watch([() => props.src, () => props.type, () => props.onlyoffice], () => {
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
    :plugins="onlyofficeConfig.plugins"
    :ai="onlyofficeConfig.ai"
    :style="style"
    @error="onlyofficeFailed = true"
  />
  <s-document-preview v-else :src="src" :type="fallbackType" :download="false" :style="style" />
</template>
