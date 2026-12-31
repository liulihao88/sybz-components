<script setup lang="ts">
import { ref } from 'vue'

const multiple = ref(false)
const loading = ref(false)
const required = ref(false)
const trigger = ref<'click' | 'hover' | 'focus'>('click')
const singleValue = ref('北京')
const multipleValue = ref<string[]>(['北京', '上海'])
const requiredValue = ref('')
const requiredSelectRef = ref()
const sameValue = ref('北京')
const emitChangeOnSame = ref(false)
const sameChangeCount = ref(0)
const options = ['北京', '上海', '广州']
const requiredRules = [{ required: true, message: '请选择城市', trigger: ['blur', 'change'] }]

const validateRequiredSelect = () => {
  requiredSelectRef.value?.validate()
}
</script>

<template>
  <s-flex direction="column" gap="12">
    <s-radio v-model="required" :options="[true, false]" simple title="required" variant="button" size="small" />
    <s-radio
      v-model="multiple"
      title="是否多选"
      variant="button"
      :options="[
        { label: 'false', value: false },
        { label: 'true', value: true },
      ]"
    />
    <s-radio v-model="loading" title="loading" type="boolean" variant="button" />
    <s-radio
      v-model="trigger"
      :options="['click', 'hover', 'focus']"
      simple
      title="trigger"
      variant="button"
      size="small"
    />
    <s-radio v-model="emitChangeOnSame" type="boolean" simple title="emitChangeOnSame" variant="button" size="small" />
    <s-select
      v-if="multiple"
      v-model="multipleValue"
      simple
      multiple
      content="选择主要城市"
      :loading="loading"
      :required="required"
      :trigger="trigger"
      :options="options"
      title="多选"
    />
    <s-select
      v-else
      v-model="singleValue"
      simple
      content="选择主要城市"
      :quick-options="['北京', '上海', { label: '', value: '广州', icon: 'mdi:ab-testing' }]"
      :loading="loading"
      :required="required"
      :trigger="trigger"
      :options="options"
      title="单选"
    />
    <s-flex gap="small">
      <s-select
        ref="requiredSelectRef"
        v-model="requiredValue"
        simple
        :rules="requiredRules"
        :options="options"
        title="城市"
      />
      <s-button size="small" @click="validateRequiredSelect">校验</s-button>
    </s-flex>
    <s-flex gap="small">
      <s-select
        v-model="sameValue"
        simple
        :options="options"
        :emit-change-on-same="emitChangeOnSame"
        title="重复选择"
        @change="sameChangeCount++"
      />
      <span>change：{{ sameChangeCount }}</span>
    </s-flex>
  </s-flex>
  <s-select input-width="160" :quick-options="[1, 5, 10]" title="inputWidth：数字 / CSS 长度，默认自适应" />
</template>
