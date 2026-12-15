<script lang="ts" setup>
import '../common/style.scss'

defineOptions({
  name: 'RMenuItemGroup',
})

const {
  title,
} = defineProps<{
  /** Title of the menu item group. */
  title?: string,
}>()

defineSlots<{
  /** Menu items in the group. */
  default?: (props: {}) => any,
  /** Custom title of the group. */
  title?: (props: {}) => any,
}>()
</script>

<template>
  <li class="r-menu-item-group" role="none">
    <div class="r-menu-item-group__title" role="presentation">
      <slot name="title">{{ title }}</slot>
    </div>
    <ul class="r-menu-item-group__list" role="menu">
      <slot></slot>
    </ul>
  </li>
</template>

<style lang="scss">
.r-menu-item-group {
  &__title {
    padding: 4px 12px;
    font-size: var(--r-common-small-font-size);
    opacity: 0.7;
  }
  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
}
</style>
