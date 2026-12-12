<script setup lang="ts">
import { ref } from 'vue'
const flexProps = ref({
  column: false,
  wrap: 'nowrap',
  ac: true,
  jsb: true,
})
</script>

<template>
  <s-flex gap column>
    <s-radio
      v-model="flexProps.column"
      size="small"
      variant="button"
      simple
      :options="[true, false]"
      title="column"
    ></s-radio>
    <s-radio
      v-model="flexProps.wrap"
      :options="['wrap', 'nowrap', 'wrap-reverse']"
      simple
      title="wrap"
      size="small"
      variant="button"
    ></s-radio>
    <s-radio
      v-model="flexProps.ac"
      :options="[true, false]"
      simple
      size="small"
      variant="button"
      title="ac（align=center，默认 false）"
    />
    <s-radio
      v-model="flexProps.jsb"
      :options="[true, false]"
      simple
      size="small"
      variant="button"
      title="jsb（justify=space-between，默认 false）"
    />
  </s-flex>
  <s-flex h="100" v-bind="flexProps">
    <div>1</div>
    <div>2</div>
  </s-flex>
</template>
