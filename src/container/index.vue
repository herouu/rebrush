<script lang="ts" setup>
import '../common/style.scss'
import RSpace from '../space/index.vue'

defineOptions({ name: 'RContainer' })

const {
  direction,
  tag = 'section',
} = defineProps<{
  /** Layout direction. Auto-detects when header/footer present. */
  direction?: 'horizontal' | 'vertical',
  /** HTML tag. */
  tag?: string,
}>()

defineSlots<{ default?: (props: {}) => any }>()
</script>

<template>
  <RSpace
    :tag="tag"
    :vertical="direction === 'vertical'"
    :wrap="false"
    class="r-container"
    :class="direction ? `is-${direction}` : undefined"
    align="stretch"
  >
    <slot></slot>
  </RSpace>
</template>

<style lang="scss">
.r-container { width: 100%; }
.r-container > .r-header, .r-container > .r-footer { flex: none; width: 100%; }
.r-container > .r-main { flex: 1 1 auto; min-width: 0; }
</style>
