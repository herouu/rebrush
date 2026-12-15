<script lang="ts" setup>
import '../common/style.scss'
import type { InputHTMLAttributes } from 'vue'
import RCheckbox from './index.vue'
import type { RValueOrKey } from '../common/key'

defineOptions({
  name: 'RCheckboxButton',
})

const {
  checked = false,
  disabled,
  indeterminate = false,
  label,
  value,
} = defineProps<{
  /** Checked state of the checkbox button. */
  checked?: boolean,
  /** Whether the checkbox button is disabled. */
  disabled?: InputHTMLAttributes['disabled'],
  /** Whether the checkbox button is indeterminate. */
  indeterminate?: boolean,
  /** Label of the checkbox button. */
  label?: string,
  /** Value of the checkbox button. */
  value?: RValueOrKey,
}>()

const emit = defineEmits<{
  /** Callback function triggered when checked state is changed. */
  (event: 'update:checked', value: boolean): void,
}>()

defineSlots<{
  /** Content of the checkbox button. */
  default?: (props: {}) => any,
}>()
</script>

<template>
  <RCheckbox
    class="r-checkbox-button"
    :checked="checked"
    :disabled="disabled"
    :indeterminate="indeterminate"
    :label="label"
    :value="value"
    @update:checked="emit('update:checked', $event)"
  >
    <slot></slot>
  </RCheckbox>
</template>

<style lang="scss">
.r-checkbox-button {
  border: 1px solid var(--r-common-color);
  padding: 2px 8px;
  cursor: pointer;
  &.is-checked {
    color: var(--r-common-primary-color);
    border-color: var(--r-common-primary-color);
  }
  &.is-disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}
</style>
