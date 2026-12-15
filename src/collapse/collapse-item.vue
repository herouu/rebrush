<script lang="ts" setup>
import '../common/style.scss'
import { ChevronRight } from 'lucide'
import { computed, inject } from 'vue'
import type { RValueOrKey } from '../common/key'
import RIcon from '../icon/index.vue'
import { collapseInjection } from './utils'

defineOptions({
  name: 'RCollapseItem',
})

const {
  disabled = false,
  name,
  title,
} = defineProps<{
  /** Whether the collapse item is disabled. */
  disabled?: boolean,
  /** Unique name of the collapse item. */
  name: RValueOrKey,
  /** Title of the collapse item. */
  title?: string,
}>()

defineSlots<{
  /** Content of the collapse item. */
  default?: (props: {}) => any,
  /** Title of the collapse item. */
  title?: (props: {}) => any,
}>()

const collapse = inject(collapseInjection, undefined)

const isActive = computed(() => collapse?.activeNames.value.some(item => String(item) === String(name)) ?? false)

function toggle() {
  if (disabled) return
  collapse?.toggle(name)
}
</script>

<template>
  <div :class="['r-collapse-item', { 'is-active': isActive, 'is-disabled': disabled }]">
    <button
      type="button"
      class="r-collapse-item__header"
      :disabled="disabled"
      :aria-expanded="isActive"
      @click="toggle"
    >
      <span class="r-collapse-item__title"><slot name="title">{{ title }}</slot></span>
      <RIcon :icon="ChevronRight" :class="['r-collapse-item__arrow', { 'is-active': isActive }]" />
    </button>
    <div v-show="isActive" class="r-collapse-item__content" role="region">
      <slot></slot>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-collapse-item {
  border-block-start: 1px solid var(--r-common-color);
  &:first-child {
    border-block-start: none;
  }
  &__header {
    @include reset.button;
    display: flex;
    align-items: center;
    justify-content: space-between;
    inline-size: 100%;
    padding: 6px 8px;
    cursor: pointer;
    color: inherit;
    text-align: start;
  }
  &__arrow {
    transition: transform 0.15s;
    &.is-active {
      transform: rotate(90deg);
    }
  }
  &__content {
    padding: 4px 8px 8px;
  }
  &.is-disabled > &__header {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
