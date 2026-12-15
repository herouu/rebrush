<script lang="ts" setup>
import '../common/style.scss'
import RSkeletonItem from './skeleton-item.vue'

defineOptions({
  name: 'RSkeleton',
})

const {
  animated = false,
  count = 1,
  loading = false,
  rows = 3,
} = defineProps<{
  /** Whether to show the animation effect. */
  animated?: boolean,
  /**
   * Number of repeated skeleton blocks.
   * @default 1
   */
  count?: number,
  /**
   * Whether to display the skeleton.
   * @default false
   */
  loading?: boolean,
  /**
   * Number of text rows.
   * @default 3
   */
  rows?: number,
}>()

defineSlots<{
  /** Real content displayed when not loading. */
  default?: (props: {}) => any,
  /** Custom skeleton template. */
  template?: (props: {}) => any,
}>()
</script>

<template>
  <template v-if="loading">
    <div
      v-for="index in count"
      :key="index"
      :class="['r-skeleton', { 'is-animated': animated }]"
    >
      <slot name="template">
        <RSkeletonItem
          v-for="row in rows"
          :key="row"
          variant="text"
          class="r-skeleton__row"
        />
      </slot>
    </div>
  </template>
  <slot v-else></slot>
</template>

<style lang="scss">
@keyframes r-skeleton-loading {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}

.r-skeleton {
  display: flex;
  flex-direction: column;
  gap: 8px;
  &__row:nth-child(odd) {
    inline-size: 90%;
  }
  &__row:last-child {
    inline-size: 60%;
  }
  &.is-animated .r-skeleton-item {
    background: linear-gradient(
      90deg,
      color-mix(in srgb, var(--r-common-color) 10%, transparent) 25%,
      color-mix(in srgb, var(--r-common-color) 22%, transparent) 37%,
      color-mix(in srgb, var(--r-common-color) 10%, transparent) 63%
    );
    background-size: 400% 100%;
    animation: r-skeleton-loading 1.4s ease infinite;
  }
}
</style>
