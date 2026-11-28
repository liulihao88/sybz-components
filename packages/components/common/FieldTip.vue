<template>
  <span v-if="content" class="s-field-tip">
    <s-tooltip :content="content" :dangerouslyUseHTMLString="dangerouslyUseHTMLString" v-bind="tooltipAttrs">
      <template #content>
        <SafeHtml v-if="dangerouslyUseHTMLString" :html="content" />
        <span v-else>{{ content }}</span>
      </template>
      <s-icon
        icon="warning"
        :size="16"
        color="var(--el-disabled-text-color)"
        cursor="help"
        aria-label="说明"
        v-bind="iconAttrs"
      />
    </s-tooltip>
  </span>
</template>

<script setup lang="ts">
import STooltip from '@/components/tooltip/src/index.vue'
import SIcon from '@/components/icon/src/index.vue'
import SafeHtml from '@/components/utils/SafeHtml.vue'
import type { SIconProps, SybzRecord } from '../../types/component-props'

defineOptions({
  name: 'SFieldTip',
})

interface FieldTipProps {
  content?: string
  dangerouslyUseHTMLString?: boolean
  iconAttrs?: SIconProps & SybzRecord
  tooltipAttrs?: SybzRecord
}

withDefaults(defineProps<FieldTipProps>(), {
  content: '',
  dangerouslyUseHTMLString: true,
  iconAttrs: () => ({}),
  tooltipAttrs: () => ({}),
})
</script>

<style scoped lang="scss">
.s-field-tip {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  align-self: center;
  line-height: 1;
  vertical-align: middle;

  // s-tooltip 的触发器默认按文字行高撑开，图标会比行盒高 1-2px，需要显式居中。
  :deep(.s-tooltip-box__text),
  :deep(.s-tooltip-box__content) {
    display: flex;
    align-items: center;
    line-height: 1;
  }
}
</style>
