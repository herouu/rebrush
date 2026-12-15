<script lang="ts" setup>
import '../common/style.scss'

defineOptions({
  name: 'RTimeline',
})

const {
  reverse = false,
} = defineProps<{
  /** Whether to reverse the timeline. */
  reverse?: boolean,
}>()

defineSlots<{
  /** Timeline items. */
  default?: (props: {}) => any,
}>()
</script>

<template>
  <ul :class="['r-timeline', { 'is-reverse': reverse }]">
    <slot></slot>
  </ul>
</template>

<style lang="scss">
.r-timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  &.is-reverse {
    display: flex;
    flex-direction: column-reverse;
  }
}
</style>
