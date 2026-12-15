<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, ref } from 'vue'
import RImageViewer from './image-viewer.vue'

defineOptions({
  name: 'RImage',
})

const {
  alt = '',
  fit = 'fill',
  height,
  initialIndex = 0,
  preview = false,
  previewSrcList = [],
  src,
  width,
} = defineProps<{
  /** Alternative text of the image. */
  alt?: string,
  /**
   * How the image should be resized to fit its container.
   * @default 'fill'
   */
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down',
  /** Height of the image. */
  height?: string | number,
  /**
   * Initial index of the preview image.
   * @default 0
   */
  initialIndex?: number,
  /** Whether clicking the image opens the preview. */
  preview?: boolean,
  /** List of preview image URLs. */
  previewSrcList?: string[],
  /** Image source URL. */
  src: string,
  /** Width of the image. */
  width?: string | number,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the image is loaded. */
  (event: 'load', value: Event): void,
  /** Callback function triggered when the image fails to load. */
  (event: 'error', value: Event): void,
}>()

defineSlots<{
  /** Content displayed when the image fails to load. */
  error?: (props: {}) => any,
  /** Content displayed while the image is loading. */
  placeholder?: (props: {}) => any,
}>()

function toSize(value: string | number | undefined) {
  return typeof value === 'number' ? `${value}px` : value
}

const style = computed<CSSProperties>(() => ({
  width: toSize(width),
  height: toSize(height),
}))

const loading = ref(true)
const failed = ref(false)
const viewerOpen = ref(false)

const viewerList = computed(() => previewSrcList.length ? previewSrcList : [src])
const viewerIndex = computed(() => previewSrcList.length ? initialIndex : 0)
const canPreview = computed(() => preview || previewSrcList.length > 0)

function onLoad(event: Event) {
  loading.value = false
  failed.value = false
  emit('load', event)
}

function onError(event: Event) {
  loading.value = false
  failed.value = true
  emit('error', event)
}

function onClick() {
  if (canPreview.value) viewerOpen.value = true
}
</script>

<template>
  <div class="r-image" :style="style">
    <img
      class="r-image__img"
      :src="src"
      :alt="alt"
      :style="{ objectFit: fit }"
      @load="onLoad"
      @error="onError"
      @click="onClick"
    >
    <div v-if="loading && !failed" class="r-image__placeholder">
      <slot name="placeholder"></slot>
    </div>
    <div v-if="failed" class="r-image__error">
      <slot name="error"></slot>
    </div>
    <RImageViewer
      v-model:open="viewerOpen"
      :url-list="viewerList"
      :initial-index="viewerIndex"
    />
  </div>
</template>

<style lang="scss">
.r-image {
  position: relative;
  display: inline-block;
  overflow: hidden;
  &__img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    cursor: pointer;
  }
  &__placeholder,
  &__error {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  &__placeholder {
    background: color-mix(in srgb, var(--r-common-color) 10%, transparent);
  }
  &__error {
    color: var(--r-common-error-color);
  }
}
</style>
