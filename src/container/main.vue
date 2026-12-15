<script lang="ts" setup>
import '../common/style.scss'
defineOptions({ name: 'RMain' })
const { tag = 'main' } = defineProps<{ tag?: string }>()
defineSlots<{ default?: (props: {}) => any }>()
</script>
<template>
  <component :is="tag" class="r-main"><slot></slot></component>
</template>
<style lang="scss">
.r-main { padding: var(--r-common-box-padding-block) var(--r-common-box-padding-inline); box-sizing: border-box; overflow: auto; }
</style>
