<script setup lang="ts">
import type { SFieldTipProps, SybzComponentTheme } from '../../../types/component-props'
/** @使用方式
<s-checkbox
  v-model="formData.categoryIds"
  :options="tableData.data"
  value="id"
  :showAll="false"
  label="name"
  :customDisabled="judgeDisabled"
></s-checkbox>
*/
import { ref, watch, computed, useAttrs } from 'vue'
import { Check, Minus } from '@element-plus/icons-vue'
import { isEmpty, getType } from '@sybz-components/utils'
import SCompTitle from '@/components/compTitle/src/index.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import { parseGap, type Gap } from '@/hooks/parseGap'
import FieldTip from '../../common/FieldTip.vue'

defineOptions({
  name: 'SCheckbox',
})
const rootAttrs = useAttrs()
interface CheckboxOptionContext<Option = Record<string, any>> {
  option: Option
  index: number
  value: unknown
}
interface CheckboxProps extends SFieldTipProps {
  title?: string
  required?: boolean
  compTitleStyle?: Record<string, any>
  type?: string
  options?: any[]
  variant?: 'checkbox' | 'button'
  modelValue?: any[]
  label?: string
  value?: string
  showAll?: boolean
  attrs?: Record<string, any>
  customDisabled?: (context: CheckboxOptionContext) => boolean | null
  customLabel?: (context: CheckboxOptionContext) => any
  gap?: Gap
  theme?: SybzComponentTheme
  size?: 'large' | 'default' | 'small'
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  title: undefined,
  required: false,
  compTitleStyle: undefined,
  type: '',
  options: () => [],
  variant: 'checkbox',
  content: '',
  contentAttrs: () => ({}),
  dangerouslyUseHTMLString: true,
  modelValue: () => [],
  label: 'label',
  value: 'value',
  showAll: true,
  attrs: () => ({}),
  // 自定义label显示多个参数的函数
  gap: '',
  theme: 'default',
  size: 'default',
})

const mergedProps = useGlobalComponentConfig('checkbox', props)
const { style } = useStyleProps()
const checkAll = ref(false)
const isIndeterminate = ref(false)
const allCheckList = ref([])

watch(
  () => props.modelValue,
  (newValue) => {
    // 一些不在options里的值, 需要考虑进来, 进行过滤. 这里还要考虑type===simple的情况
    let pureValue = []
    if (isEmpty(newValue) || typeof newValue !== 'object') {
      pureValue = []
    } else {
      pureValue = newValue.filter((v) => {
        return props.options.some((val) => {
          let res = props.type === 'simple' ? val === v : val[props.value]
          return res
        })
      })
    }

    if (isEmpty(pureValue)) {
      isIndeterminate.value = false
      checkAll.value = false
    } else if (pureValue.length === props.options.length) {
      isIndeterminate.value = false
      checkAll.value = true
    } else {
      isIndeterminate.value = true
      checkAll.value = false
    }
  },
  { deep: true, immediate: true },
)

const emits = defineEmits(['update:modelValue'])
function checkAllChange() {
  const optionAll = props.options.map((v) => {
    let res = props.type === 'simple' ? v : v[props.value]
    return res
  })
  if (isIndeterminate.value || (checkAll.value === false && isIndeterminate.value === true)) {
    emitValue(optionAll)
  } else if (checkAll.value === true && isIndeterminate.value === false) {
    emitValue(optionAll)
  } else if (checkAll.value === false && isIndeterminate.value === false) {
    emitValue([])
  }
}
const checkType = computed(() => {
  const obj = {
    checkbox: 'el-checkbox',
    button: 'el-checkbox-button',
  }
  return obj[mergedProps.value.variant] ?? 'el-checkbox'
})
const getOptionValue = (option: any) => (props.type === 'simple' ? option : option[props.value!])
const isDisabled = computed(
  () => rootAttrs.disabled === '' || Boolean(rootAttrs.disabled ?? mergedProps.value.disabled),
)
const getOptionDisabled = (option: any, index: number) => {
  if (isDisabled.value) return true
  if (getType(props.customDisabled) !== 'function') {
    return false
  }
  return props.customDisabled({ option, index, value: getOptionValue(option) }) ?? false
}
const checkAllClass = computed(() => ({
  's-checkbox__all--none': !checkAll.value && !isIndeterminate.value,
  's-checkbox__all--indeterminate': isIndeterminate.value,
  's-checkbox__all--checked': checkAll.value && !isIndeterminate.value,
  [`el-checkbox-button--${mergedProps.value.size}`]:
    mergedProps.value.variant === 'button' && ['small', 'large'].includes(mergedProps.value.size),
}))
function emitValue(item) {
  allCheckList.value = item
  emits('update:modelValue', allCheckList.value)
}
function handleLabel(option, index) {
  // 如果customLabel是函数就执行customLabel的函数去处理label显示
  if (typeof props.customLabel === 'function') {
    return props.customLabel({ option, index, value: getOptionValue(option) })
  } else {
    let res = props.type === 'simple' ? option : option[props.label]
    return res
  }
}
const filteredAttrs = computed(() => {
  const { label: _label, ...rest } = rootAttrs
  return rest
})
const checkboxModel = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emitValue(value)
  },
})

const gapValues = computed(() => parseGap(props.gap, 8))
const hasGap = computed(() => mergedProps.value.variant !== 'button' && props.gap !== '' && props.gap !== undefined)
const checkboxClass = computed(() => ({
  's-gap-checkbox': hasGap.value,
  's-checkbox--chenghua': mergedProps.value.theme === 'chenghua',
  's-checkbox--shijingshan': mergedProps.value.theme === 'shijingshan',
  's-checkbox--sybz': mergedProps.value.theme === 'sybz',
  's-checkbox--button': mergedProps.value.variant === 'button',
  's-checkbox--show-all': mergedProps.value.showAll,
}))
</script>

<template>
  <div
    class="s-checkbox"
    :class="checkboxClass"
    :style="[style, hasGap ? { '--s-checkbox-gap-x': gapValues.x, '--s-checkbox-gap-y': gapValues.y } : undefined]"
  >
    <span v-if="mergedProps.title || mergedProps.content" class="s-checkbox__title">
      <SCompTitle
        :title="mergedProps.title"
        type="label"
        :required="mergedProps.required"
        :comp-title-style="mergedProps.compTitleStyle"
      />
      <FieldTip
        v-if="mergedProps.content"
        :content="mergedProps.content"
        :dangerouslyUseHTMLString="mergedProps.dangerouslyUseHTMLString"
        :icon-attrs="mergedProps.contentAttrs?.iconAttrs"
        :tooltip-attrs="mergedProps.contentAttrs?.tooltipAttrs"
      />
    </span>
    <div class="s-checkbox__content">
      <component
        :is="checkType"
        v-if="mergedProps.showAll"
        v-model="checkAll"
        class="s-checkbox__all"
        :class="checkAllClass"
        :size="mergedProps.size || undefined"
        :indeterminate="isIndeterminate"
        v-bind="$attrs"
        :disabled="isDisabled"
        @change="checkAllChange"
      >
        <span v-if="mergedProps.variant === 'button'" class="s-checkbox__all-icon" aria-hidden="true">
          <el-icon v-if="isIndeterminate"><Minus /></el-icon>
          <el-icon v-else-if="checkAll"><Check /></el-icon>
        </span>
        全选
      </component>
      <el-checkbox-group
        v-model="checkboxModel"
        v-bind="{ disabled: mergedProps.disabled, ...filteredAttrs, size: mergedProps.size || undefined }"
        class="s-checkbox__wrapper"
      >
        <slot>
          <component
            :is="checkType"
            v-bind="rootAttrs"
            v-for="(item, index) in props.options"
            :key="index"
            :size="mergedProps.size || undefined"
            :value="getOptionValue(item)"
            :label="props.type === 'simple' ? item : item[props.label!]"
            :disabled="getOptionDisabled(item, index)"
            class="s-checkbox__item"
          >
            <slot :name="props.type === 'simple' ? item : item.slot" v-bind="props.type === 'simple' ? {} : item">
              {{ handleLabel(item, index) }}
            </slot>
          </component>
        </slot>
      </el-checkbox-group>
    </div>
  </div>
</template>

<style scoped lang="scss">
.s-checkbox {
  display: flex;
  align-items: flex-start;

  .s-checkbox__title {
    display: inline-flex;
    flex: none;
    align-self: center;
    align-items: center;
    gap: 4px;
    margin-right: 12px;

    :deep(.s-comp-title) {
      margin-right: 0;
    }
  }

  .s-checkbox__content {
    display: contents;
  }

  .s-checkbox__all {
    font-weight: bold;
    margin-bottom: 0;
    white-space: nowrap;
    margin-right: var(--el-checkbox-margin-right, 24px);
  }
}

.s-checkbox--button {
  --s-checkbox-button-primary: var(--el-color-primary);
  --s-checkbox-button-soft: var(--el-color-primary-light-9);
  --s-checkbox-button-radius: var(--el-border-radius-base);
  align-items: center;
  min-width: 0;

  .s-checkbox__content {
    display: flex;
    align-items: center;
    min-width: 0;
    max-width: 100%;
    padding: 1px;
    border-radius: var(--s-checkbox-button-radius);
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .s-checkbox__content::-webkit-scrollbar {
    display: none;
  }

  .s-checkbox__all {
    display: inline-flex;
    align-items: center;
    font-weight: var(--el-font-weight-primary);
    margin-right: 0;
    vertical-align: top;
  }

  .s-checkbox__wrapper {
    display: flex;
    align-items: flex-start;
    flex: none;
    flex-wrap: nowrap;
  }

  :deep(.el-checkbox-button) {
    flex: none;
  }

  :deep(.s-checkbox__all .el-checkbox-button__inner) {
    display: inline-flex;
    align-items: center;
    border-top-left-radius: var(--s-checkbox-button-radius);
    border-bottom-left-radius: var(--s-checkbox-button-radius);
  }

  :deep(.s-checkbox__all--indeterminate .el-checkbox-button__inner) {
    border-color: var(--s-checkbox-button-primary);
    background: var(--s-checkbox-button-soft);
    color: var(--s-checkbox-button-primary);
    box-shadow: -1px 0 0 0 var(--s-checkbox-button-primary);
  }

  .s-checkbox__all-icon {
    display: inline-flex;
    width: 1em;
    height: 1em;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    margin-right: 6px;
    border: 1px solid var(--el-border-color);
    border-radius: 4px;
    background: var(--el-fill-color-blank);

    .el-icon {
      font-size: calc(1em - 4px);
    }
  }

  .s-checkbox__all--indeterminate .s-checkbox__all-icon {
    border-color: var(--s-checkbox-button-primary);
    background: var(--s-checkbox-button-primary);
    color: var(--el-color-white);
  }

  .s-checkbox__all--checked .s-checkbox__all-icon {
    border-color: var(--el-color-white);
    background: var(--el-color-white);
    color: var(--s-checkbox-button-primary);
  }
}

.s-checkbox--button.s-checkbox--chenghua {
  --s-checkbox-button-primary: var(--s-ch-primary);
  --s-checkbox-button-soft: var(--s-ch-primary-soft);
  --s-checkbox-button-radius: var(--s-ch-radius);
}

.s-checkbox--button.s-checkbox--shijingshan {
  --s-checkbox-button-primary: var(--s-sjs-primary);
  --s-checkbox-button-soft: var(--s-sjs-primary-soft);
  --s-checkbox-button-radius: var(--s-sjs-radius);
}

.s-checkbox--button.s-checkbox--sybz {
  --s-checkbox-button-primary: var(--s-sybz-primary);
  --s-checkbox-button-soft: var(--s-sybz-primary-soft);
  --s-checkbox-button-radius: var(--s-sybz-radius);
}

.s-checkbox--button.s-checkbox--show-all {
  :deep(.s-checkbox__wrapper .el-checkbox-button:first-child .el-checkbox-button__inner) {
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
  }
}

.s-gap-checkbox {
  .s-checkbox__all {
    font-weight: bold;
    margin-bottom: 0;
    white-space: nowrap;
    margin-right: var(--s-checkbox-gap-x) !important;
  }

  .s-checkbox__wrapper {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--s-checkbox-gap-x);
    row-gap: var(--s-checkbox-gap-y);

    .s-checkbox__item {
      display: inline-flex;
      align-items: center;
    }
    :deep(.el-checkbox) {
      margin-right: 0;
    }
  }
}
</style>
