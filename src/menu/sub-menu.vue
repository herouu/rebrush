<script lang="ts" setup>
import '../common/style.scss'
import { ChevronDown } from 'lucide'
import { computed, inject } from 'vue'
import RIcon from '../icon/index.vue'
import { menuInjection } from './utils'

defineOptions({
  name: 'RSubMenu',
})

const {
  disabled = false,
  index,
  title,
} = defineProps<{
  /** Whether to disable the sub menu. */
  disabled?: boolean,
  /** Unique index of the sub menu. */
  index: string,
  /** Title of the sub menu. */
  title?: string,
}>()

defineSlots<{
  /** Sub menu items. */
  default?: (props: {}) => any,
  /** Custom title of the sub menu. */
  title?: (props: {}) => any,
}>()

const menu = inject(menuInjection, undefined)
const opened = computed(() => menu?.isOpen(index) ?? false)

function toggle() {
  if (disabled) return
  menu?.toggle(index)
}
</script>

<template>
  <li
    :class="['r-sub-menu', { 'is-opened': opened, 'is-disabled': disabled }]"
    role="none"
  >
    <button
      type="button"
      class="r-sub-menu__title"
      :disabled="disabled"
      :aria-expanded="opened"
      @click="toggle"
    >
      <slot name="title">{{ title }}</slot>
      <RIcon :icon="ChevronDown" :class="['r-sub-menu__arrow', { 'is-opened': opened }]" />
    </button>
    <ul v-show="opened" class="r-menu r-menu--vertical r-sub-menu__list" role="menu">
      <slot></slot>
    </ul>
  </li>
</template>

<style lang="scss">
@use '../common/_reset';

.r-sub-menu {
  &__title {
    @include reset.button;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    inline-size: 100%;
    padding: 6px 12px;
    cursor: pointer;
    color: inherit;
    text-align: start;
  }
  &__arrow {
    transition: transform 0.15s;
    &.is-opened {
      transform: rotate(180deg);
    }
  }
  &__list {
    padding-inline-start: 12px;
  }
  &.is-disabled > &__title {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
