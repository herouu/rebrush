<script lang="ts" setup>
import '../common/style.scss'
import { provide } from 'vue'
import { useLocal } from '../common/utils'
import RPopover from '../popover/index.vue'
import { dropdownInjection } from './utils'

defineOptions({
  name: 'RDropdown',
})

const {
  open = false,
  trigger = 'hover',
} = defineProps<{
  /** Whether the dropdown is open. */
  open?: boolean,
  /**
   * How to trigger the dropdown.
   * @default 'hover'
   */
  trigger?: 'hover' | 'click',
}>()

const emit = defineEmits<{
  /** Callback function triggered when a dropdown item is clicked. */
  (event: 'command', command: string | number | object | undefined, value: MouseEvent): void,
  /** Callback function triggered when visibility is changed. */
  (event: 'update:open', value: typeof open): void,
}>()

defineSlots<{
  /** Content of the dropdown menu. */
  default?: (props: {}) => any,
  /** Content of the dropdown menu. */
  dropdown?: (props: {}) => any,
  /** Trigger content of the dropdown. */
  anchor?: (props: {}) => any,
}>()

const internalOpen = useLocal({
  get: () => open,
  set: value => {
    emit('update:open', value)
  },
})

function close() {
  internalOpen.value = false
}

function handleClick(command: string | number | object | undefined, event: MouseEvent) {
  close()
  emit('command', command, event)
}

provide(dropdownInjection, {
  close,
  handleClick,
})
</script>

<template>
  <RPopover
    v-model:open="internalOpen"
    :trigger="trigger"
    side="bottom"
    align="start"
  >
    <template #anchor>
      <slot name="anchor"><slot></slot></slot>
    </template>
    <slot name="dropdown"><slot></slot></slot>
  </RPopover>
</template>
