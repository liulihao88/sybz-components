<template>
  <div class="s-tabs-box" :class="boxClass" :style="[boxStyle, style]">
    <div v-if="hasExtra" ref="extraRef" class="s-tabs__extra">
      <slot name="extra">{{ mergedProps.extra }}</slot>
    </div>
    <el-tabs v-bind="forwardedAttrs" v-model="tabsValue">
      <slot>
        <template v-for="tab in mergedProps.options" :key="tab[mergedProps.value]">
          <el-tab-pane :name="tab[mergedProps.value]" :label="tab[mergedProps.label]" v-bind="mergedProps.subAttrs">
            <template #label>
              <span class="s-tabs__label" @mouseenter="handleMouseEnter(tab[mergedProps.value])">
                <slot :name="tab[mergedProps.value] + '-label'">
                  <span class="s-tabs__label-text">{{ tab[mergedProps.label] }}</span>
                </slot>
              </span>
            </template>
            <slot :name="tab[mergedProps.value]"></slot>
          </el-tab-pane>
        </template>
      </slot>
    </el-tabs>
  </div>
</template>
<script setup lang="ts">
import type { STabsSelfProps } from '../../../types/component-props'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useAttrs, useSlots, watch } from 'vue'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { TabsPropsPublic } from 'element-plus'
import { processWidth } from '@sybz-components/utils'
import { useMobile } from '@/hooks/useMobile'

defineOptions({
  name: 'STabs',
  inheritAttrs: false,
})

const attrs = useAttrs()
const slots = useSlots()
const props = withDefaults(defineProps<STabsSelfProps>(), {
  modelValue: '',
  options: () => [],
  label: 'label',
  value: 'value',
  subAttrs: () => ({}),
  trigger: 'click',
  type: '',
  theme: 'default',
  size: 'default',
  width: '',
  height: '',
})
const emits = defineEmits(['update:modelValue'])
const mergedProps = useGlobalComponentConfig('tabs', props)
const { isMobile } = useMobile()
const { style } = useStyleProps()
const extraRef = ref<HTMLElement>()
const extraWidth = ref(0)
const capsuleReady = ref(false)
let capsuleFrame = 0
function scheduleCapsuleTransition() {
  cancelAnimationFrame(capsuleFrame)
  capsuleReady.value = false
  capsuleFrame = requestAnimationFrame(() => {
    capsuleFrame = requestAnimationFrame(() => {
      capsuleReady.value = true
    })
  })
}
const hasExtra = computed(() =>
  Boolean(slots.extra || (mergedProps.value.extra !== undefined && mergedProps.value.extra !== '')),
)
let extraObserver: ResizeObserver | undefined

function observeExtra() {
  extraObserver?.disconnect()
  if (!extraRef.value) {
    extraWidth.value = 0
    return
  }
  extraObserver = new ResizeObserver(([entry]) => {
    extraWidth.value = entry?.borderBoxSize?.[0]?.inlineSize ?? extraRef.value?.offsetWidth ?? 0
  })
  extraObserver.observe(extraRef.value)
}
onMounted(observeExtra)
onMounted(scheduleCapsuleTransition)
watch(hasExtra, () => nextTick(observeExtra))
onBeforeUnmount(() => {
  extraObserver?.disconnect()
  cancelAnimationFrame(capsuleFrame)
})

const isCapsuleType = computed(() => ['capsule', 'capsule-theme'].includes(mergedProps.value.type as string))
const isThemeRadiusCapsule = computed(() => mergedProps.value.type === 'capsule-theme')
const isChenghuaTheme = computed(() => mergedProps.value.theme === 'chenghua')
const isShijingshanTheme = computed(() => mergedProps.value.theme === 'shijingshan')
const isSybzTheme = computed(() => mergedProps.value.theme === 'sybz')
const hasActiveTab = computed(
  () =>
    mergedProps.value.modelValue !== '' &&
    mergedProps.value.modelValue !== undefined &&
    mergedProps.value.modelValue !== null,
)
watch(
  hasActiveTab,
  (active, previous) => {
    if (active && !previous) scheduleCapsuleTransition()
  },
  { flush: 'sync' },
)

const forwardedAttrs = computed(() => {
  const nextAttrs = { ...attrs } as Record<string, unknown>

  delete nextAttrs.type
  delete nextAttrs.theme

  if (!isCapsuleType.value && mergedProps.value.type) {
    nextAttrs.type = mergedProps.value.type
  }

  return nextAttrs
})

const tabsValue = computed({
  get(): TabsPropsPublic['modelValue'] {
    // Element Plus 的声明只包含 string / number，但运行时按值匹配 tab name。
    // 在适配层保留 s-tabs 支持的 boolean 与空值，避免收窄公共 API。
    return mergedProps.value.modelValue as TabsPropsPublic['modelValue']
  },
  set(val: TabsPropsPublic['modelValue']) {
    emits('update:modelValue', val)
  },
})

const boxClass = computed(() => [
  {
    's-tabs-box--capsule': isCapsuleType.value,
    's-tabs-box--capsule-ready': capsuleReady.value,
    's-tabs-box--capsule-theme': isThemeRadiusCapsule.value,
    's-tabs-box--no-active': isCapsuleType.value && !hasActiveTab.value,
    's-tabs-box--has-width': Boolean(mergedProps.value.width),
    's-tabs-box--has-height': Boolean(mergedProps.value.height),
    's-tabs-box--custom-header-margin': mergedProps.value.headerMargin !== undefined,
    's-tabs-box--chenghua': isChenghuaTheme.value,
    's-tabs-box--shijingshan': isShijingshanTheme.value,
    's-tabs-box--sybz': isSybzTheme.value,
    's-tabs-box--has-extra': hasExtra.value,
    's-is-mobile': isMobile.value,
  },
  `s-tabs-box--size-${mergedProps.value.size || 'default'}`,
])
const boxStyle = computed(() => ({
  ...(hasExtra.value ? { '--s-tabs-extra-space': `${extraWidth.value + 12}px` } : {}),
  ...(mergedProps.value.width ? { width: processWidth(mergedProps.value.width, true) } : {}),
  ...(mergedProps.value.height
    ? {
        '--s-tabs-height': processWidth(mergedProps.value.height, true),
      }
    : {}),
  ...(mergedProps.value.headerMargin !== undefined
    ? {
        '--s-tabs-header-margin':
          typeof mergedProps.value.headerMargin === 'number'
            ? processWidth(mergedProps.value.headerMargin, true)
            : mergedProps.value.headerMargin,
      }
    : {}),
}))

// 鼠标悬停时切换标签页
const handleMouseEnter = (tabVal: string) => {
  if (mergedProps.value.trigger === 'hover') {
    emits('update:modelValue', tabVal)
  }
}
</script>
<style lang="scss" scoped>
.s-tabs-box {
  position: relative;
  --s-tabs-item-height: 40px;
  --s-tabs-item-padding-x: 20px;
  --s-tabs-font-size: 16px;
  --s-tabs-icon-size: 18px;
  --s-tabs-label-gap: 6px;
  --s-tabs-arrow-color: var(--el-text-color-primary);
  --s-tabs-arrow-hover-color: var(--el-color-primary);
  --s-tabs-arrow-inset: 0px;
  --s-tabs-arrow-clearance: 24px;

  &.s-tabs-box--has-extra:not(.s-tabs-box--capsule) :deep(.el-tabs__header) {
    box-sizing: border-box;
    padding-right: var(--s-tabs-extra-space);
  }

  .s-tabs__extra {
    position: absolute;
    z-index: 6;
    top: 0;
    right: 0;
    display: inline-flex;
    align-items: center;
    height: var(--s-tabs-item-height);
    white-space: nowrap;
  }

  &.s-tabs-box--custom-header-margin :deep(.el-tabs__header) {
    margin: var(--s-tabs-header-margin);
  }

  &.s-tabs-box--size-mini {
    --s-tabs-item-height: 24px;
    --s-tabs-item-padding-x: 8px;
    --s-tabs-font-size: 12px;
    --s-tabs-icon-size: 14px;
    --s-tabs-label-gap: 2px;
  }

  &.s-tabs-box--size-small {
    --s-tabs-item-height: 32px;
    --s-tabs-item-padding-x: 12px;
    --s-tabs-font-size: 14px;
    --s-tabs-icon-size: 16px;
    --s-tabs-label-gap: 4px;
  }

  &.s-tabs-box--size-large {
    --s-tabs-item-height: 48px;
    --s-tabs-item-padding-x: 24px;
    --s-tabs-font-size: 18px;
    --s-tabs-icon-size: 22px;
    --s-tabs-label-gap: 8px;
  }

  // 移动端默认尺寸更紧凑，显式传入 mini / small / large 时仍沿用对应尺寸。
  &.s-is-mobile:not(.s-tabs-box--size-mini):not(.s-tabs-box--size-small):not(.s-tabs-box--size-large) {
    --s-tabs-item-height: 36px;
    --s-tabs-item-padding-x: 14px;
    --s-tabs-font-size: 14px;
    --s-tabs-icon-size: 16px;
    --s-tabs-label-gap: 4px;
  }

  &.s-tabs-box--has-height {
    --s-tabs-item-height: var(--s-tabs-height);
  }

  &.s-tabs-box--has-height:not(.s-tabs-box--capsule) {
    height: var(--s-tabs-height);

    :deep(.el-tabs),
    :deep(.el-tabs__header),
    :deep(.el-tabs__nav-wrap),
    :deep(.el-tabs__nav-scroll),
    :deep(.el-tabs__nav) {
      height: 100%;
    }
  }

  :deep(.el-tabs__item) {
    height: var(--s-tabs-item-height);
    padding: 0 var(--s-tabs-item-padding-x);
    font-size: var(--s-tabs-font-size);
    line-height: var(--s-tabs-item-height);
  }

  :deep(.el-tabs__nav-wrap:after) {
    height: 1px;
  }

  :deep(.el-tabs__nav-wrap.is-scrollable:not(.is-left):not(.is-right)) {
    padding-right: 0;
    padding-left: 0;
  }

  :deep(.el-tabs__nav-scroll) {
    clip-path: inset(0 var(--s-tabs-arrow-clip-right, 0px) 0 var(--s-tabs-arrow-clip-left, 0px));
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev:not(.is-disabled) ~ .el-tabs__nav-scroll) {
    --s-tabs-arrow-clip-left: var(--s-tabs-arrow-clearance);
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next:not(.is-disabled) ~ .el-tabs__nav-scroll) {
    --s-tabs-arrow-clip-right: var(--s-tabs-arrow-clearance);
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev),
  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next) {
    z-index: 5;
    top: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    color: var(--s-tabs-arrow-color);
    background: transparent;
    font-size: 16px;
    line-height: 1;
    transform: translateY(-50%);
    transition: color 0.2s ease;
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev .el-icon),
  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next .el-icon) {
    filter: drop-shadow(0 1px 2px rgba(16, 24, 40, 0.35));
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev) {
    left: var(--s-tabs-arrow-inset);
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next) {
    right: var(--s-tabs-arrow-inset);
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev:hover),
  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next:hover) {
    color: var(--s-tabs-arrow-hover-color);
  }

  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-prev.is-disabled),
  :deep(.el-tabs__nav-wrap:not(.is-left):not(.is-right) > .el-tabs__nav-next.is-disabled) {
    opacity: 0;
    pointer-events: none;
  }

  :deep(.s-tabs__label) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--s-tabs-label-gap);
    max-width: 100%;
  }

  :deep(.s-tabs__label .el-icon) {
    flex: 0 0 auto;
    font-size: var(--s-tabs-icon-size);
  }

  :deep(.s-tabs__label-text) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.s-tabs-box--capsule {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  width: auto;
  max-width: 100%;

  &.s-tabs-box--has-extra {
    width: 100%;

    :deep(.el-tabs) {
      max-width: calc(100% - var(--s-tabs-extra-space));
    }

    .s-tabs__extra {
      height: calc(
        var(--s-tabs-capsule-height) + (var(--s-tabs-capsule-outer-gap) * 2) + (var(--s-tabs-capsule-border-width) * 2)
      );
    }
  }

  --s-tabs-capsule-bg: #f3f5fb;
  --s-tabs-capsule-border-color: rgba(16, 24, 40, 0.08);
  --s-tabs-capsule-active-bg: color-mix(in srgb, var(--el-color-primary) 11%, #ffffff);
  --s-tabs-capsule-active-border-color: color-mix(in srgb, var(--el-color-primary) 32%, transparent);
  --s-tabs-capsule-active-color: var(--el-color-primary);
  --s-tabs-capsule-hover-bg: rgba(16, 24, 40, 0.055);
  --s-tabs-capsule-hover-color: var(--el-color-primary);
  --s-tabs-capsule-color: #1f2937;
  --s-tabs-capsule-muted-color: #7b8190;
  --s-tabs-capsule-active-shadow: rgba(64, 158, 255, 0.22);
  --s-tabs-capsule-height: 40px;
  --s-tabs-capsule-padding-x: 14px;
  --s-tabs-capsule-font-size: 14px;
  --s-tabs-capsule-icon-size: 18px;
  --s-tabs-capsule-label-gap: 6px;
  --s-tabs-capsule-item-gap: 2px;
  --s-tabs-capsule-outer-gap: 4px;
  --s-tabs-capsule-border-width: 1px;
  --s-tabs-capsule-radius: 999px;
  --s-tabs-arrow-color: var(--s-tabs-capsule-active-color);
  --s-tabs-arrow-hover-color: var(--s-tabs-capsule-active-color);
  --s-tabs-arrow-inset: var(--s-tabs-capsule-outer-gap);
  --s-tabs-arrow-clearance: 28px;

  &.s-tabs-box--capsule-theme {
    --s-tabs-capsule-radius: var(--s-theme-radius, 8px);
  }

  &.s-tabs-box--size-mini {
    --s-tabs-capsule-height: 24px;
    --s-tabs-capsule-padding-x: 8px;
    --s-tabs-capsule-font-size: 12px;
    --s-tabs-capsule-icon-size: 14px;
    --s-tabs-capsule-label-gap: 2px;
    --s-tabs-capsule-item-gap: 2px;
    --s-tabs-capsule-outer-gap: 2px;
  }

  &.s-tabs-box--size-small {
    --s-tabs-capsule-height: 32px;
    --s-tabs-capsule-padding-x: 10px;
    --s-tabs-capsule-font-size: 12px;
    --s-tabs-capsule-icon-size: 14px;
    --s-tabs-capsule-label-gap: 4px;
    --s-tabs-capsule-item-gap: 2px;
    --s-tabs-capsule-outer-gap: 2px;
  }

  &.s-tabs-box--size-large {
    --s-tabs-capsule-height: 48px;
    --s-tabs-capsule-padding-x: 20px;
    --s-tabs-capsule-font-size: 16px;
    --s-tabs-capsule-icon-size: 22px;
    --s-tabs-capsule-label-gap: 8px;
    --s-tabs-capsule-item-gap: 4px;
  }

  &.s-is-mobile:not(.s-tabs-box--size-mini):not(.s-tabs-box--size-small):not(.s-tabs-box--size-large) {
    --s-tabs-capsule-height: 34px;
    --s-tabs-capsule-padding-x: 12px;
    --s-tabs-capsule-font-size: 13px;
    --s-tabs-capsule-icon-size: 16px;
    --s-tabs-capsule-label-gap: 4px;
    --s-tabs-capsule-item-gap: 2px;
  }

  &.s-tabs-box--has-height {
    height: var(--s-tabs-height);

    :deep(.el-tabs),
    :deep(.el-tabs__header),
    :deep(.el-tabs__nav-wrap),
    :deep(.el-tabs__nav-scroll) {
      height: 100%;
    }

    :deep(.el-tabs__nav) {
      height: 100%;
    }

    :deep(.el-tabs__item),
    :deep(.el-tabs__active-bar) {
      height: 100% !important;
      line-height: normal;
    }

    :deep(.el-tabs__nav-wrap) {
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.78),
        0 1px 4px rgba(17, 24, 39, 0.08);
    }

    :deep(.el-tabs__active-bar::before) {
      box-shadow:
        0 0 0 1px var(--s-tabs-capsule-active-shadow),
        inset 0 1px 0 rgba(255, 255, 255, 0.72);
    }
  }

  :deep(.el-tabs) {
    display: inline-flex;
    flex-direction: column;
    width: auto;
    max-width: 100%;
  }

  :deep(.el-tabs__header) {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    height: calc(
      var(--s-tabs-capsule-height) + (var(--s-tabs-capsule-outer-gap) * 2) + (var(--s-tabs-capsule-border-width) * 2)
    );
    width: auto;
    max-width: 100%;
  }

  :deep(.el-tabs__nav-wrap) {
    box-sizing: border-box;
    flex: none;
    display: inline-flex;
    align-items: center;
    height: 100%;
    width: auto;
    max-width: 100%;
    margin-bottom: 0;
    padding: var(--s-tabs-capsule-outer-gap);
    border: var(--s-tabs-capsule-border-width) solid var(--s-tabs-capsule-border-color);
    border-radius: var(--s-tabs-capsule-radius);
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.82), rgba(255, 255, 255, 0.28)), var(--s-tabs-capsule-bg);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.78),
      0 4px 18px rgba(17, 24, 39, 0.08);
  }

  :deep(.el-tabs__nav-wrap::after) {
    display: none;
  }

  :deep(.el-tabs__active-bar) {
    z-index: 2;
    bottom: 0;
    display: block;
    height: var(--s-tabs-capsule-height) !important;
    border-radius: var(--s-tabs-capsule-radius);
    background: transparent !important;
    transition:
      width 0.42s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: width, transform;
  }

  &:not(.s-tabs-box--capsule-ready) :deep(.el-tabs__active-bar) {
    transition: none;
  }

  :deep(.el-tabs__active-bar::before) {
    position: absolute;
    inset: 0 calc(var(--s-tabs-capsule-padding-x) * -1);
    box-sizing: border-box;
    border: 1px solid var(--s-tabs-capsule-active-border-color);
    border-radius: var(--s-tabs-capsule-radius);
    background: var(--s-tabs-capsule-active-bg);
    box-shadow:
      0 2px 14px var(--s-tabs-capsule-active-shadow),
      inset 0 0px 0 rgba(255, 255, 255, 0.72);
    content: '';
  }

  &.s-tabs-box--no-active :deep(.el-tabs__active-bar) {
    display: none;
  }

  :deep(.el-tabs__nav-scroll) {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
  }

  :deep(.el-tabs__nav) {
    position: relative;
    display: inline-flex;
    float: none;
    align-items: center;
    gap: var(--s-tabs-capsule-item-gap);
    width: max-content;
    height: var(--s-tabs-capsule-height);
    border: 0;
  }

  &.s-tabs-box--has-width {
    :deep(.el-tabs),
    :deep(.el-tabs__header),
    :deep(.el-tabs__nav-wrap),
    :deep(.el-tabs__nav-scroll) {
      width: 100%;
    }
  }

  :deep(.el-tabs__nav-prev),
  :deep(.el-tabs__nav-next) {
    border: 0;
    border-radius: var(--s-tabs-capsule-radius);
  }

  :deep(.el-tabs__nav-wrap.is-scrollable:not(.is-left):not(.is-right)) {
    padding-right: var(--s-tabs-capsule-outer-gap);
    padding-left: var(--s-tabs-capsule-outer-gap);
  }

  :deep(.el-tabs__item) {
    position: relative;
    z-index: 3;
    min-width: 0;
    height: var(--s-tabs-capsule-height);
    padding: 0 var(--s-tabs-capsule-padding-x) !important;
    border: 0;
    border-radius: var(--s-tabs-capsule-radius);
    color: var(--s-tabs-capsule-color);
    font-size: var(--s-tabs-capsule-font-size);
    font-weight: 700;
    line-height: var(--s-tabs-capsule-height);
    transition:
      background-color 0.2s,
      color 0.2s,
      box-shadow 0.2s;
  }

  :deep(.el-tabs__item:not(.is-active):hover) {
    background: var(--s-tabs-capsule-hover-bg);
    box-shadow: inset 0 0 0 1px rgba(16, 24, 40, 0.035);
    color: var(--s-tabs-capsule-hover-color);
  }

  :deep(.el-tabs__item.is-active) {
    border-color: transparent;
    background: transparent;
    box-shadow: none;
    color: var(--s-tabs-capsule-active-color);
  }

  :deep(.el-tabs__item.is-active .s-tabs__label) {
    color: inherit;
  }

  :deep(.s-tabs__label) {
    gap: var(--s-tabs-capsule-label-gap);
    height: 100%;
    color: inherit;
    letter-spacing: 0;
  }

  :deep(.s-tabs__label .el-icon) {
    flex: 0 0 auto;
    font-size: var(--s-tabs-capsule-icon-size);
  }
}
</style>
