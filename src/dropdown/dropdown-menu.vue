<script lang="ts" setup>
import '../common/style.scss'

defineOptions({
  name: 'RDropdownMenu',
})

defineSlots<{
  /** Dropdown items. */
  default?: (props: {}) => any,
}>()
</script>

<template>
  <ul class="r-dropdown-menu" role="menu">
    <slot></slot>
  </ul>
</template>

<style lang="scss">
.r-dropdown-menu {
  margin: 0;
  padding: 4px 0;
  list-style: none;
  min-inline-size: 120px;
}
</style>
