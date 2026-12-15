<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft, ChevronRight, X } from 'lucide'
import { computed, ref, watch } from 'vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RImageViewer',
})

const {
  initialIndex = 0,
  open = false,
  urlList = [],
} = defineProps<{
  /**
   * Initial index of the displayed image.
   * @default 0
   */
  initialIndex?: number,
  /**
   * Whether to display the image viewer.
   * @default false
   */
  open?: boolean,
  /** List of image URLs. */
  urlList?: string[],
}>()

const emit = defineEmits<{
  /** Callback function triggered when visibility is changed. */
  (event: 'update:open', value: typeof open): void,
  /** Callback function triggered when the viewer is closed. */
  (event: 'close'): void,
}>()

const internalOpen = useLocal({
  get: () => open,
  set: value => {
    emit('update:open', value)
  },
})

const current = ref(initialIndex)

watch(() => internalOpen.value, value => {
  if (value) {
    current.value = Math.min(Math.max(initialIndex, 0), Math.max(urlList.length - 1, 0))
  }
})

const currentUrl = computed(() => urlList[current.value])

function close() {
  internalOpen.value = false
  emit('close')
}

function prev() {
  if (!urlList.length) return
  current.value = (current.value - 1 + urlList.length) % urlList.length
}

function next() {
  if (!urlList.length) return
  current.value = (current.value + 1) % urlList.length
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="internalOpen"
      class="r-image-viewer"
      role="dialog"
      aria-modal="true"
      @click.self="close"
    >
      <button type="button" class="r-image-viewer__close" aria-label="Close" @click="close">
        <RIcon :icon="X" />
      </button>
      <button
        v-if="urlList.length > 1"
        type="button"
        class="r-image-viewer__arrow is-left"
        aria-label="Previous image"
        @click="prev"
      >
        <RIcon :icon="ChevronLeft" />
      </button>
      <img v-if="currentUrl" :src="currentUrl" alt="" class="r-image-viewer__img">
      <button
        v-if="urlList.length > 1"
        type="button"
        class="r-image-viewer__arrow is-right"
        aria-label="Next image"
        @click="next"
      >
        <RIcon :icon="ChevronRight" />
      </button>
    </div>
  </Teleport>
</template>

<style lang="scss">
@use '../common/_reset';

.r-image-viewer {
  position: fixed;
  z-index: 2000;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(0 0 0 / 80%);
  &__img {
    max-inline-size: 90vw;
    max-block-size: 90vh;
    object-fit: contain;
  }
  &__close,
  &__arrow {
    @include reset.button;
    position: absolute;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    color: #fff;
    cursor: pointer;
  }
  &__close {
    inset-block-start: 16px;
    inset-inline-end: 16px;
  }
  &__arrow {
    inset-block-start: 50%;
    transform: translateY(-50%);
    &.is-left {
      inset-inline-start: 16px;
    }
    &.is-right {
      inset-inline-end: 16px;
    }
  }
}
</style>
