<script setup lang="ts">
import { isSybzTheme } from '../../../utils/src/theme'
import type { SIconValue, SIconProps, SybzComponentTheme } from '../../../types/component-props'
import { computed, useAttrs, useSlots } from 'vue'
import SIcon from '@/components/icon/src/index.vue'
import RichTextContent from '@/components/utils/RichTextContent.vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'

defineOptions({
  name: 'SWarning',
})

interface Props {
  content?: string
  title?: string
  /** 标题右侧内容，也可使用 extra 插槽 */
  extra?: string
  theme?: SybzComponentTheme
  type?: 'primary' | 'success' | 'info' | 'simple' | 'warning' | 'danger'
  dangerouslyUseHTMLString?: boolean
  icon?: boolean | SIconValue
  size?: 'mini' | 'small' | 'default' | 'large'
  customStyle?: Record<string, any>
  iconAttrs?: SIconProps & Record<string, any>
}

const props = withDefaults(defineProps<Props>(), {
  content: '',
  title: '',
  extra: '',
  theme: 'default',
  type: 'primary',
  dangerouslyUseHTMLString: true,
  icon: true,
  size: 'default',
  customStyle: () => ({}),
  iconAttrs: () => ({}),
})
const mergedProps = useGlobalComponentConfig('warning', props)

const attrs = useAttrs()
const slots = useSlots()
const { style } = useStyleProps()
const htmlStringEnabled = computed(() => Boolean(mergedProps.value.dangerouslyUseHTMLString))
const hasTitle = computed(() => Boolean(slots.title || mergedProps.value.title))
const hasExtra = computed(() => Boolean(slots.extra || mergedProps.value.extra))
const hasContent = computed(() =>
  Boolean(slots.content || slots.default || String(mergedProps.value.content ?? '').trim()),
)
const hasHeight = computed(() => Boolean(style.value.height))

const iconSizeMap = { mini: 14, small: 14, default: 16, large: 18 } as const
const resolvedIconSize = computed(() => iconSizeMap[mergedProps.value.size] ?? 16)

const resolvedType = computed(() => {
  const type = mergedProps.value.type
  return ['primary', 'success', 'info', 'simple', 'warning', 'danger'].includes(type) ? type : 'primary'
})

const resolvedIconAttrs = computed<SIconProps>(() => {
  const { icon, iconAttrs, theme } = mergedProps.value
  const type = resolvedType.value
  return {
    icon:
      typeof icon === 'boolean'
        ? type === 'danger'
          ? 'circle-close'
          : type === 'success'
            ? 'circle-check'
            : 'warning'
        : icon,
    type: type === 'danger' ? 'danger' : type === 'warning' ? 'warning' : type === 'success' ? 'success' : 'primary',
    theme,
    size: resolvedIconSize.value,
    ...iconAttrs,
  }
})

function parseClass(): string {
  const type = resolvedType.value
  const themeClass = isSybzTheme(mergedProps.value.theme) ? ` s-warning-box--${mergedProps.value.theme}` : ''
  return `s-warning__${type}${themeClass}`
}
</script>

<template>
  <div
    :class="[parseClass(), `s-warning-box--${mergedProps.size}`, { 'is-fixed-height': hasHeight }]"
    class="s-warning-box"
    :style="[mergedProps.customStyle, style]"
    v-bind="attrs"
  >
    <div class="s-warning-box__body">
      <span v-if="$slots.icon || mergedProps.icon" class="s-warning-box__icon-slot">
        <slot name="icon">
          <img
            v-if="
              resolvedType === 'warning' &&
              mergedProps.icon === true &&
              !mergedProps.iconAttrs.icon &&
              !mergedProps.iconAttrs.color &&
              !mergedProps.iconAttrs.type
            "
            src="../notic.png"
            alt=""
            class="s-warning-box__img"
          />
          <s-icon v-else-if="mergedProps.icon" v-bind="resolvedIconAttrs" class="s-warning-box__icon" />
        </slot>
      </span>
      <div class="s-warning-box__container">
        <div
          v-if="hasTitle || hasExtra"
          class="s-warning-box__title-row"
          :class="{ 's-warning-box__title-row--with-content': hasContent }"
        >
          <div v-if="hasTitle" class="s-warning-box__title" :class="`s-warning-box__title--${resolvedType}`">
            <RichTextContent v-if="htmlStringEnabled" :theme="mergedProps.theme">
              <slot name="title">
                {{ mergedProps.title }}
              </slot>
            </RichTextContent>
            <slot v-else name="title">
              {{ mergedProps.title }}
            </slot>
          </div>
          <div v-if="hasExtra" class="s-warning-box__title-extra">
            <RichTextContent v-if="htmlStringEnabled" :theme="mergedProps.theme">
              <slot name="extra">{{ mergedProps.extra }}</slot>
            </RichTextContent>
            <slot v-else name="extra">{{ mergedProps.extra }}</slot>
          </div>
        </div>
        <div v-if="hasContent" class="s-warning-box__content">
          <slot name="content">
            <slot>
              <RichTextContent v-if="htmlStringEnabled" :html="mergedProps.content" :theme="mergedProps.theme" />
              <span v-else v-text="mergedProps.content" />
            </slot>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.s-warning-box {
  width: 100%;
  display: flex;
  box-sizing: border-box;
  min-width: 0;
  align-items: baseline;
  padding: 8px 8px;
  border: 1px solid var(--el-color-warning-light-5);
  border-radius: 4px;

  &.is-fixed-height {
    align-items: center;
  }

  &.s-warning-box--mini {
    padding: 4px 6px;

    .s-warning-box__title-row {
      font-size: 13px;
    }

    .s-warning-box__content {
      font-size: 12px;
    }

    .s-warning-box__icon,
    .s-warning-box__img {
      width: 14px;
      height: 14px;
    }
  }

  &.s-warning-box--small {
    padding: 6px 8px;

    .s-warning-box__title-row {
      font-size: 14px;
    }

    .s-warning-box__content {
      font-size: 13px;
    }

    .s-warning-box__icon,
    .s-warning-box__img {
      width: 14px;
      height: 14px;
    }
  }

  &.s-warning-box--large {
    padding: 12px 16px;

    .s-warning-box__title-row {
      font-size: 18px;
    }

    .s-warning-box__content {
      font-size: 15px;

      :deep(.s-tag) {
        vertical-align: max(0px, calc(0.5em - 6.5px));
      }
    }

    .s-warning-box__icon,
    .s-warning-box__img {
      width: 18px;
      height: 18px;
    }
  }

  .s-warning-box__body {
    display: flex;
    align-items: baseline;
    width: 100%;
  }

  .s-warning-box__container {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .s-warning-box__title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 16px;
    font-weight: 500;

    &.s-warning-box__title-row--with-content {
      margin-bottom: 4px;
    }
  }

  .s-warning-box__title {
    min-width: 0;

    &.s-warning-box__title--primary,
    &.s-warning-box__title--info {
      color: var(--el-color-primary);
    }

    &.s-warning-box__title--success {
      color: var(--el-color-success);
    }

    &.s-warning-box__title--warning {
      color: var(--el-color-warning);
    }

    &.s-warning-box__title--danger {
      color: var(--el-color-danger);
    }

    &.s-warning-box__title--simple {
      color: var(--45);
    }
  }

  .s-warning-box__title-extra {
    flex: 0 0 auto;
    margin-left: auto;
    color: var(--el-text-color-secondary);
    font-weight: 400;
    text-align: right;
  }

  .s-warning-box__content {
    font-size: 14px;
    font-weight: 400;
    color: var(--el-text-color-primary);
    overflow: auto;
  }
  .s-warning-box__icon-slot {
    display: inline-flex;
    align-items: center;
    flex: none;
    margin-right: var(--s-warning-icon-gap, 4px);
  }

  .s-warning-box__icon {
    flex-shrink: 0;
    position: relative;
    top: 3px;
    width: 16px;
    height: 16px;
  }
  .s-warning-box__img {
    flex-shrink: 0;
    position: relative;
    top: 2px;
    width: 16px;
    height: 16px;
  }
  :deep(code) {
    padding: 3px 6px;
    border-radius: 4px;
    background-color: var(--el-fill-color-light);
    transition:
      color 0.25s,
      background-color 0.25s;
  }
  :deep(blue) {
    margin: 0;
    border-radius: 4px;
    background-color: var(--el-fill-color-light);
    color: var(--el-color-primary);
    padding: 0.15rem 0.5rem;
    font-family: var(--code-font-family);
    font-size: var(--vp-code-font-size);
    line-height: var(--code-line-height);
    transition:
      color 0.25s,
      background-color 0.25s;
  }
}

.s-warning__primary,
.s-warning__info {
  border: 1px solid var(--line);
  background: var(--el-color-primary-light-9);
  border-left: 5px solid var(--el-color-primary);
  :deep(code) {
    background-color: var(--el-color-primary-light-8);
    color: var(--el-color-primary-dark-2);
  }
}
.s-warning__simple {
  .s-warning-box__content {
    color: var(--45);
  }
  border: unset;
  padding: 0;
}
.s-warning__warning {
  background: var(--el-color-warning-light-9);
  border: 1px solid var(--el-color-warning-light-5);
  border-left: 5px solid var(--el-color-warning);
  :deep(code) {
    background-color: var(--el-color-warning-light-8);
    color: var(--el-color-warning-dark-2);
  }
}
.s-warning__success {
  background: var(--el-color-success-light-9);
  border: 1px solid var(--el-color-success-light-5);
  border-left: 5px solid var(--el-color-success);
  :deep(code) {
    background-color: var(--el-color-success-light-8);
    color: var(--el-color-success-dark-2);
  }
}
.s-warning__danger {
  background: var(--el-color-danger-light-9);
  border: 1px solid var(--el-color-danger-light-5);
  border-left: 5px solid var(--el-color-danger);
  :deep(code) {
    background-color: var(--el-color-danger-light-8);
    color: var(--el-color-danger-dark-2);
  }
}
</style>
