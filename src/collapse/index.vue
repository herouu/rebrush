<script lang="ts" setup>
import '../common/style.scss'
import { computed, provide } from 'vue'
import type { RValueOrKey } from '../common/key'
import { useLocal } from '../common/utils'
import { collapseInjection } from './utils'

defineOptions({
  name: 'RCollapse',
})

const {
  accordion = false,
  modelValue,
} = defineProps<{
  /** Whether to activate accordion mode. */
  accordion?: boolean,
  /** Active item name(s). */
  modelValue?: RValueOrKey | RValueOrKey[],
}>()

const emit = defineEmits<{
  /** Callback function triggered when the active items are changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the active items are changed. */
  (event: 'change', value: typeof modelValue): void,
}>()

defineSlots<{
  /** Collapse items. */
  default?: (props: {}) => any,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const activeNames = computed<RValueOrKey[]>(() => {
  if (Array.isArray(internalValue.value)) return internalValue.value
  return internalValue.value === undefined ? [] : [internalValue.value]
})

function toggle(name: RValueOrKey) {
  const active = activeNames.value
  if (accordion) {
    internalValue.value = active.some(item => String(item) === String(name)) ? undefined : name
  } else if (active.some(item => String(item) === String(name))) {
    internalValue.value = active.filter(item => String(item) !== String(name))
  } else {
    internalValue.value = active.concat(name)
  }
}

provide(collapseInjection, {
  activeNames,
  toggle,
})
</script>

<template>
  <div class="r-collapse" role="tablist" aria-multiselectable="true">
    <slot></slot>
  </div>
</template>

<style lang="scss">
.r-collapse {
  border-block-start: 1px solid var(--r-common-color);
  border-block-end: 1px solid var(--r-common-color);
}
</style>
