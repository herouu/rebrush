<script lang="ts" setup>
import '../common/style.scss'
import { inject } from 'vue'
import { dropdownInjection } from './utils'

defineOptions({
  name: 'RDropdownItem',
})

const {
  command,
  disabled = false,
  divided = false,
} = defineProps<{
  /** Command value passed to the dropdown command event. */
  command?: string | number | object,
  /** Whether to disable the dropdown item. */
  disabled?: boolean,
  /** Whether to display a divider above the item. */
  divided?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the dropdown item is clicked. */
  (event: 'click', value: MouseEvent): void,
}>()

defineSlots<{
  /** Content of the dropdown item. */
  default?: (props: {}) => any,
}>()

const dropdown = inject(dropdownInjection, undefined)

function onClick(event: MouseEvent) {
  if (disabled) return
  emit('click', event)
  dropdown?.handleClick(command, event)
}
</script>

<template>
  <li
    class="r-dropdown-item"
    :class="{ 'is-disabled': disabled, 'is-divided': divided }"
    role="none"
  >
    <button
      type="button"
      class="r-dropdown-item__button"
      :disabled="disabled"
      role="menuitem"
      @click="onClick"
    >
      <slot></slot>
    </button>
  </li>
</template>

<style lang="scss">
@use '../common/_reset';

.r-dropdown-item {
  &.is-divided {
    margin-block-start: 4px;
    padding-block-start: 4px;
    border-block-start: 1px solid color-mix(in srgb, var(--r-common-color) 30%, transparent);
  }
  &__button {
    @include reset.button;
    display: block;
    inline-size: 100%;
    padding: 4px 12px;
    cursor: pointer;
    color: inherit;
    text-align: start;
    white-space: nowrap;
  }
  &.is-disabled > &__button {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
