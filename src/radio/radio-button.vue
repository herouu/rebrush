<script lang="ts" setup>
import '../common/style.scss'
import type { InputHTMLAttributes } from 'vue'
import RRadio from './index.vue'
import type { RValueOrKey } from '../common/key'

defineOptions({
  name: 'RRadioButton',
})

const {
  checked = false,
  disabled,
  label,
  name,
  value,
} = defineProps<{
  /** Checked state of the radio button. */
  checked?: boolean,
  /** Whether the radio button is disabled. */
  disabled?: InputHTMLAttributes['disabled'],
  /** Label of the radio button. */
  label?: string,
  /** Native input name of the radio button. */
  name?: string,
  /** Value of the radio button. */
  value?: RValueOrKey,
}>()

const emit = defineEmits<{
  /** Callback function triggered when checked state is changed. */
  (event: 'update:checked', value: boolean): void,
}>()

defineSlots<{
  /** Content of the radio button. */
  default?: (props: {}) => any,
}>()
</script>

<template>
  <RRadio
    class="r-radio-button"
    :checked="checked"
    :disabled="disabled"
    :name="name"
    :value="value"
    @update:checked="emit('update:checked', $event)"
  >
    <slot></slot>
  </RRadio>
</template>

<style lang="scss">
.r-radio-button {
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
