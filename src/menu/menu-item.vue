<script lang="ts" setup>
import '../common/style.scss'
import { computed, inject } from 'vue'
import { menuInjection } from './utils'

defineOptions({
  name: 'RMenuItem',
})

const {
  disabled = false,
  index,
} = defineProps<{
  /** Whether to disable the menu item. */
  disabled?: boolean,
  /** Unique index of the menu item. */
  index: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the menu item is clicked. */
  (event: 'click', index: string, indexPath: string[]): void,
}>()

defineSlots<{
  /** Content of the menu item. */
  default?: (props: {}) => any,
}>()

const menu = inject(menuInjection, undefined)
const active = computed(() => menu?.activeIndex.value === index)

function onClick() {
  if (disabled) return
  const indexPath = [index]
  menu?.select(index, indexPath, null)
  emit('click', index, indexPath)
}
</script>

<template>
  <li class="r-menu-item" :class="{ 'is-active': active, 'is-disabled': disabled }" role="none">
    <button
      type="button"
      class="r-menu-item__button"
      :disabled="disabled"
      role="menuitem"
      :aria-current="active ? 'page' : undefined"
      @click="onClick"
    >
      <slot></slot>
    </button>
  </li>
</template>

<style lang="scss">
@use '../common/_reset';

.r-menu-item {
  &__button {
    @include reset.button;
    display: flex;
    align-items: center;
    gap: 4px;
    inline-size: 100%;
    padding: 6px 12px;
    cursor: pointer;
    color: inherit;
    text-align: start;
  }
  &.is-active > .r-menu-item__button {
    color: var(--r-common-primary-color);
    text-decoration: underline;
  }
  &.is-disabled > .r-menu-item__button {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
