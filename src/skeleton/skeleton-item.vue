<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed } from 'vue'

defineOptions({
  name: 'RSkeletonItem',
})

const {
  height,
  variant = 'text',
  width,
} = defineProps<{
  /** Height of the skeleton item. */
  height?: string | number,
  /**
   * Variant of the skeleton item.
   * @default 'text'
   */
  variant?: 'text' | 'rect' | 'circle' | 'button' | 'image',
  /** Width of the skeleton item. */
  width?: string | number,
}>()

defineSlots<{
  /** Content of the skeleton item. */
  default?: (props: {}) => any,
}>()

function toSize(value: string | number | undefined) {
  return typeof value === 'number' ? `${value}px` : value
}

const style = computed<CSSProperties>(() => ({
  width: toSize(width),
  height: toSize(height),
}))
</script>

<template>
  <div :class="['r-skeleton-item', `is-${variant}`]" :style="style">
    <slot></slot>
  </div>
</template>

<style lang="scss">
.r-skeleton-item {
  display: block;
  background: color-mix(in srgb, var(--r-common-color) 15%, transparent);
  &.is-text {
    block-size: 1em;
    inline-size: 100%;
  }
  &.is-rect {
    block-size: 100px;
    inline-size: 100%;
  }
  &.is-circle {
    border-radius: 50%;
    block-size: 48px;
    inline-size: 48px;
  }
  &.is-button {
    border-radius: 4px;
    block-size: 32px;
    inline-size: 80px;
  }
  &.is-image {
    block-size: 150px;
    inline-size: 200px;
  }
}
</style>
