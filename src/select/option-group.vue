<script lang="ts" setup>
import '../common/style.scss'
import RSpace from '../space/index.vue'

defineOptions({
  name: 'RSelectOptionGroup',
})

const {
  disabled = false,
  label,
} = defineProps<{
  /** Whether the group is disabled. */
  disabled?: boolean,
  /** Label of the option group. */
  label?: string,
}>()

defineSlots<{
  /** Options in the group. */
  default?: (props: {}) => any,
  /** Custom label of the option group. */
  label?: (props: {}) => any,
}>()
</script>

<template>
  <RSpace vertical :wrap="false" class="r-select-option-group" :class="{ 'is-disabled': disabled }">
    <div v-if="label || $slots.label" class="r-select-option-group__label">
      <slot name="label">{{ label }}</slot>
    </div>
    <slot></slot>
  </RSpace>
</template>

<style lang="scss">
.r-select-option-group {
  &__label {
    opacity: 0.7;
    font-size: var(--r-common-small-font-size);
  }
  &.is-disabled {
    opacity: 0.6;
  }
}
</style>
