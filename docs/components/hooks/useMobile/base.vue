<script setup lang="ts">
import { ref } from 'vue'
import MobileState from './state.vue'

const device = ref<'pc' | 'auto' | 'mobile'>('pc')
</script>

<template>
  <s-flex gap="small" column>
    <s-radio
      v-model="device"
      :options="['pc', 'auto', 'mobile']"
      type="simple"
      title="device：pc / auto / mobile，默认 pc"
    />
    <s-config-provider :device="device">
      <MobileState />
    </s-config-provider>
  </s-flex>
</template>
