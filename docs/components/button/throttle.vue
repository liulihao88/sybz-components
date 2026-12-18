<script setup lang="ts">
import { ref } from 'vue'
import { $toast } from '@sybz-components/utils'

const timeValue = ref(1000)
const handleClick = () => {
  $toast('handleClick')
}
</script>

<template>
  <div>
    <s-switch v-model="timeValue" active-text="节流" inactive-text="节流" :active-value="1000" :inactive-value="0" />
    <s-button :time="timeValue" icon="plus" @click="handleClick">1秒点击节流</s-button>
    <s-button :loading="false" :time="timeValue" @click="handleClick">1秒节流，不显示 loading</s-button>
  </div>
</template>
