<script setup lang="ts">
import { computed, ref, useAttrs, useSlots } from 'vue'
import type { ImageInstance } from 'element-plus'
import {
  Download,
  FullScreen,
  RefreshLeft,
  RefreshRight,
  ScaleToOriginal,
  ZoomIn,
  ZoomOut,
} from '@element-plus/icons-vue'
import { $toast, processWidth } from '@sybz-components/utils'
import useGlobalComponentConfig from '@/hooks/useGlobalComponentConfig'
import { useStyleProps } from '@/hooks/useStyleProps'
import type { SImageSrcResolver } from '@/types/component-props'

defineOptions({
  name: 'SImage',
  inheritAttrs: false,
})

interface SImageSelfProps {
  src?: string
  width?: string | number | boolean
  w?: string | number | boolean
  height?: string | number | boolean
  h?: string | number | boolean
  basePath?: string
  resolver?: SImageSrcResolver
  preview?: boolean
  download?: boolean
  downloadFileName?: string
  previewSrcList?: string[]
}

const props = withDefaults(defineProps<SImageSelfProps>(), {
  src: '',
  width: undefined,
  height: undefined,
  basePath: '',
  resolver: undefined,
  preview: false,
  download: true,
  downloadFileName: '',
  previewSrcList: () => [],
})

const attrs = useAttrs()
const slots = useSlots()
const forwardedSlotNames = computed(() => Object.keys(slots).filter((name) => name !== 'toolbar'))
const imageRef = ref<ImageInstance>()
const previewMode = ref<'contain' | 'original'>('contain')
const naturalSize = ref<{ width: number; height: number }>()
const mergedProps = useGlobalComponentConfig('image', props)
const { style } = useStyleProps()
const isAbsoluteSource = (src: string) => /^(?:[a-z][a-z\d+.-]*:|\/\/|\/|#)/i.test(src)
const callAttrsListeners = (listener: unknown, args: unknown[]) => {
  if (Array.isArray(listener)) {
    for (const item of listener) {
      if (typeof item === 'function') item(...args)
    }
  } else if (typeof listener === 'function') {
    listener(...args)
  }
}

const syncPreviewMode = () => {
  const size = naturalSize.value
  if (!size?.width || !size.height) {
    previewMode.value = 'contain'
    return
  }
  const scale = Math.min(window.innerWidth / size.width, window.innerHeight / size.height)
  previewMode.value = scale > 1 ? 'original' : 'contain'
}

const resolveSource = (src: string) => {
  if (!src || isAbsoluteSource(src)) return src

  const resolverResult = mergedProps.value.resolver?.(src)
  if (resolverResult) return resolverResult

  const basePath = mergedProps.value.basePath.replace(/\/+$/, '')
  const relativeSrc = src.replace(/^\/+/, '')
  return basePath ? `${basePath}/${relativeSrc}` : src
}

const imageAttrs = computed(() => {
  const resolvedSrc = resolveSource(mergedProps.value.src)
  const previewSrcList = mergedProps.value.previewSrcList.length
    ? mergedProps.value.previewSrcList.map(resolveSource)
    : mergedProps.value.preview && resolvedSrc
      ? [resolvedSrc]
      : []
  const userOnLoad = attrs.onLoad
  const userOnShow = attrs.onShow

  return {
    ...attrs,
    src: resolvedSrc,
    previewSrcList,
    onLoad: (event: Event) => {
      const image = event.target
      if (image instanceof HTMLImageElement && image.naturalWidth && image.naturalHeight) {
        naturalSize.value = { width: image.naturalWidth, height: image.naturalHeight }
      }
      callAttrsListeners(userOnLoad, [event])
    },
    onShow: (...args: unknown[]) => {
      syncPreviewMode()
      callAttrsListeners(userOnShow, args)
    },
    style: [
      {
        width: mergedProps.value.width === undefined ? undefined : processWidth(mergedProps.value.width, true),
        height: mergedProps.value.height === undefined ? undefined : processWidth(mergedProps.value.height, true),
      },
      attrs.style,
    ],
  }
})

const showPreview = () => imageRef.value?.showPreview()

interface PreviewViewerToolbarScope {
  reset: () => void
  actions: (action: 'zoomIn' | 'zoomOut' | 'clockwise' | 'anticlockwise', options?: { zoomRate?: number }) => void
}

const getPreviewImage = (event: MouseEvent) => {
  const button = event.currentTarget
  if (!(button instanceof HTMLElement)) return
  return button.closest('.el-image-viewer__wrapper')?.querySelector<HTMLImageElement>('.el-image-viewer__img')
}

const setPreviewMode = (event: MouseEvent, reset: () => void, contain: boolean) => {
  const image = getPreviewImage(event)
  if (!image) return
  const isContain = image.style.maxWidth === '100%'
  if (isContain === contain) {
    reset()
    reset()
  } else {
    reset()
  }
  return image
}

const fitPreview = (event: MouseEvent, scope: PreviewViewerToolbarScope) => {
  const image = setPreviewMode(event, scope.reset, true)
  if (!image || !image.naturalWidth || !image.naturalHeight) return
  const canvas = image.closest('.el-image-viewer__canvas')
  if (!(canvas instanceof HTMLElement)) return
  const fitScale = Math.min(canvas.clientWidth / image.naturalWidth, canvas.clientHeight / image.naturalHeight)
  if (fitScale > 1) scope.actions('zoomIn', { zoomRate: fitScale })
}

const togglePreviewMode = (event: MouseEvent, scope: PreviewViewerToolbarScope) => {
  const image = getPreviewImage(event)
  if (!image) return
  if (previewMode.value === 'contain') {
    setPreviewMode(event, scope.reset, false)
    previewMode.value = 'original'
  } else {
    fitPreview(event, scope)
    previewMode.value = 'contain'
  }
}

const downloadPreviewImage = async (index: number) => {
  const url = imageAttrs.value.previewSrcList[index]
  if (!url) {
    $toast('当前图片没有可下载的地址', 'e')
    return
  }

  let fileName = mergedProps.value.downloadFileName.trim()
  if (!fileName) {
    fileName = `image-${index + 1}`
    try {
      const name = decodeURIComponent(new URL(url, window.location.href).pathname.split('/').pop() || '')
      if (name) fileName = name
    } catch {
      // 无法解析地址时使用默认文件名。
    }
  }
  fileName = fileName.replace(/[\\/:*?"<>|]/g, '-')

  const save = (href: string, openInNewTab = false) => {
    const link = document.createElement('a')
    link.href = href
    link.download = fileName
    if (openInNewTab) {
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
    }
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  try {
    const response = await fetch(url)
    if (!response.ok) {
      $toast(`图片下载失败（${response.status}），请检查图片地址或权限`, 'e')
      return
    }
    const objectUrl = URL.createObjectURL(await response.blob())
    save(objectUrl)
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000)
  } catch {
    // 跨域未开放 CORS 或网络错误时，原地址可能只会打开图片。
    save(url, true)
    $toast('无法自动下载，已尝试打开原图；如未保存，请右键另存为', 'w')
  }
}

defineExpose({
  showPreview,
})
</script>

<template>
  <el-image ref="imageRef" v-bind="imageAttrs" class="s-image" :style="style">
    <template v-for="name in forwardedSlotNames" #[name]="scope">
      <slot :name="name" v-bind="scope ?? {}" />
    </template>
    <template v-if="$slots.toolbar || mergedProps.download" #toolbar="scope">
      <slot v-if="$slots.toolbar" name="toolbar" v-bind="scope" />
      <template v-else>
        <el-icon title="缩小" @click="scope.actions('zoomOut')"><ZoomOut /></el-icon>
        <el-icon title="放大" @click="scope.actions('zoomIn')"><ZoomIn /></el-icon>
        <el-icon
          :title="previewMode === 'contain' ? '原始大小' : '自适应屏幕'"
          :aria-label="previewMode === 'contain' ? '原始大小' : '自适应屏幕'"
          @click="togglePreviewMode($event, scope)"
        >
          <ScaleToOriginal v-if="previewMode === 'contain'" />
          <FullScreen v-else />
        </el-icon>
        <i class="el-image-viewer__actions__divider" />
        <el-icon title="逆时针旋转" @click="scope.actions('anticlockwise')"><RefreshLeft /></el-icon>
        <el-icon title="顺时针旋转" @click="scope.actions('clockwise')"><RefreshRight /></el-icon>
        <i class="el-image-viewer__actions__divider" />
        <el-icon title="下载图片" aria-label="下载图片" @click="downloadPreviewImage(scope.activeIndex)">
          <Download />
        </el-icon>
      </template>
    </template>
  </el-image>
</template>
