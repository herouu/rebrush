<script lang="ts" setup>
import '../common/style.scss'
import RCheckbox from '../checkbox/index.vue'
import type { RValueOrKey } from '../common/key'

defineOptions({
  name: 'RSelectOption',
})

const {
  disabled = false,
  label,
  value,
} = defineProps<{
  /** Whether the option is disabled. */
  disabled?: boolean,
  /** Display label of the option. */
  label?: string,
  /** Option value. */
  value: RValueOrKey,
}>()

defineSlots<{
  /** Custom content of the option. */
  default?: (props: {}) => any,
}>()
</script>

<template>
  <RCheckbox
    :value="value"
    :label="label"
    :disabled="disabled"
    class="r-select-option"
  >
    <slot>{{ label }}</slot>
  </RCheckbox>
</template>
