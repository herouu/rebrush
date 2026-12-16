<script lang="ts" setup>
import '../common/style.scss'
import type { RValueOrKey } from '../common/key'
import type { SizeProps } from '../common/utils'
import { useLocal } from '../common/utils'

defineOptions({
  name: 'RCheckTag',
})

const {
  checked,
  defaultChecked = false,
  disabled = false,
  size,
  type,
  value,
} = defineProps<{
  /** Whether the check tag is checked. */
  checked?: boolean,
  /**
   * Initial checked state when not using v-model.
   * @default false
   */
  defaultChecked?: boolean,
  /** Whether to disable the check tag. */
  disabled?: boolean,
  /** Type of the check tag. */
  type?: 'primary' | 'success' | 'info' | 'warning' | 'error',
  /** Value of the check tag. */
  value?: RValueOrKey,
} & SizeProps>()

const emit = defineEmits<{
  /** Callback function triggered when the checked state is changed. */
  (event: 'update:checked', value: boolean): void,
  /** Callback function triggered when the checked state is changed. */
  (event: 'change', value: boolean): void,
}>()

defineSlots<{
  /** Content of the check tag. */
  default?: (props: {}) => any,
}>()

const internalChecked = useLocal({
  get: () => checked ?? defaultChecked,
  set: (value: boolean) => {
    emit('update:checked', value)
    emit('change', value)
  },
})

function toggle() {
  if (disabled) return
  internalChecked.value = !internalChecked.value
}
</script>

<template>
  <button
    type="button"
    :class="['r-check-tag', size, type, { 'is-checked': internalChecked, 'is-disabled': disabled }]"
    :disabled="disabled"
    :aria-pressed="internalChecked"
    @click="toggle"
  >
    <slot></slot>
  </button>
</template>

<style lang="scss">
@use '../common/_reset';

.r-check-tag {
  @include reset.button;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid var(--r-common-color);
  border-radius: 4px;
  cursor: pointer;
  color: inherit;
  font: inherit;
  background: transparent;
  transition: background-color 0.15s, color 0.15s;
  &.is-checked {
    background: var(--r-element-color, var(--r-common-primary-color));
    color: var(--r-common-background-color);
    border-color: var(--r-element-color, var(--r-common-primary-color));
  }
  &.is-disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  &.small {
    font-size: var(--r-common-small-font-size);
  }
  &.large {
    font-size: var(--r-common-large-font-size);
  }
}
</style>
