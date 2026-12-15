<script lang="ts" setup>
import '../common/style.scss'
import { provide, reactive, ref, toRef } from 'vue'
import { menuInjection } from './utils'

defineOptions({
  name: 'RMenu',
})

const {
  collapse = false,
  defaultActive,
  defaultOpeneds = [],
  mode = 'vertical',
  uniqueOpened = false,
} = defineProps<{
  /** Whether to collapse the menu. */
  collapse?: boolean,
  /** Index of the active menu item by default. */
  defaultActive?: string,
  /** Indexes of opened sub menus by default. */
  defaultOpeneds?: string[],
  /**
   * Display mode of the menu.
   * @default 'vertical'
   */
  mode?: 'vertical' | 'horizontal',
  /** Whether to keep only one sub menu opened. */
  uniqueOpened?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when a menu item is selected. */
  (event: 'select', index: string, indexPath: string[], item: unknown): void,
  /** Callback function triggered when a sub menu is opened. */
  (event: 'open', index: string): void,
  /** Callback function triggered when a sub menu is closed. */
  (event: 'close', index: string): void,
}>()

defineSlots<{
  /** Menu items. */
  default?: (props: {}) => any,
}>()

const activeIndex = ref<string | undefined>(defaultActive)
const opened = reactive(new Set<string>(defaultOpeneds))

function isOpen(index: string) {
  return opened.has(index)
}

function select(index: string, indexPath: string[], item: unknown) {
  activeIndex.value = index
  emit('select', index, indexPath, item)
}

function toggle(index: string) {
  if (opened.has(index)) {
    opened.delete(index)
    emit('close', index)
  } else {
    if (uniqueOpened) {
      const previous = [...opened]
      opened.clear()
      previous.forEach(item => emit('close', item))
    }
    opened.add(index)
    emit('open', index)
  }
}

provide(menuInjection, {
  activeIndex,
  isOpen,
  select,
  toggle,
})

provide('RMenu#collapse', toRef(() => collapse))
</script>

<template>
  <ul
    :class="['r-menu', `r-menu--${mode}`, { 'is-collapse': collapse }]"
    role="menubar"
    :aria-orientation="mode === 'horizontal' ? 'horizontal' : 'vertical'"
  >
    <slot></slot>
  </ul>
</template>

<style lang="scss">
.r-menu {
  margin: 0;
  padding: 0;
  list-style: none;
  &--vertical {
    display: flex;
    flex-direction: column;
  }
  &--horizontal {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 4px;
  }
}
</style>
