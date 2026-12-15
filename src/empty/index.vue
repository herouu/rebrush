<script lang="ts" setup>
import '../common/style.scss'
import RSpace from '../space/index.vue'

defineOptions({ name: 'REmpty' })

const {
  description = 'No Data',
  imageSize = 100,
} = defineProps<{
  /** Description text. */
  description?: string,
  /** Image size (px). */
  imageSize?: number,
}>()

defineSlots<{
  image?: (props: {}) => any,
  description?: (props: {}) => any,
  default?: (props: {}) => any,
}>()
</script>

<template>
  <RSpace vertical align="center" justify="center" class="r-empty">
    <div class="r-empty__image" :style="{ width: `${imageSize}px`, height: `${imageSize}px` }">
      <slot name="image">
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
          <rect x="15" y="25" width="70" height="45" rx="4" fill="none" stroke="currentColor" stroke-width="2" />
          <path d="M15 40h70M35 55h30" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="50" cy="62" r="3" fill="currentColor" />
        </svg>
      </slot>
    </div>
    <div class="r-empty__description">
      <slot name="description">{{ description }}</slot>
    </div>
    <div v-if="$slots.default" class="r-empty__bottom">
      <slot></slot>
    </div>
  </RSpace>
</template>

<style lang="scss">
.r-empty { padding-block: var(--r-common-box-padding-block); color: var(--r-common-text-color); opacity: 0.85; }
.r-empty__description { margin-block-start: 4px; }
.r-empty__bottom { margin-block-start: 8px; }
</style>
