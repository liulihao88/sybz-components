<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { $toast } from '@sybz-components/utils'

const emit = defineEmits<{ refresh: [] }>()

function refresh() {
  emit('refresh')
  $toast('已刷新')
}

function onKeydown(event: KeyboardEvent) {
  if (!event.metaKey || event.key !== 'Enter' || event.repeat) return
  const target = event.target
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest('input, textarea, select, [contenteditable]'))
  )
    return
  event.preventDefault()
  refresh()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <button
    class="doc-refresh-button"
    type="button"
    title="刷新当前文档（⌘+Enter）"
    aria-label="刷新当前文档（⌘+Enter）"
    @click="refresh"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11a8 8 0 1 0-2.4 6.2M20 4v7h-7" />
    </svg>
  </button>
</template>

<style scoped>
.doc-refresh-button {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-left: 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-alt);
  cursor: pointer;
}

.doc-refresh-button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.doc-refresh-button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.doc-refresh-button svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentcolor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
