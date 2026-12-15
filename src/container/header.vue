<script lang="ts" setup>
import '../common/style.scss'
defineOptions({ name: 'RHeader' })
const { height, tag = 'header' } = defineProps<{ height?: string, tag?: string }>()
defineSlots<{ default?: (props: {}) => any }>()
</script>
<template>
  <component :is="tag" class="r-header" :style="height ? { height } : undefined"><slot></slot></component>
</template>
<style lang="scss">
.r-header { padding: var(--r-common-box-padding-block) var(--r-common-box-padding-inline); box-sizing: border-box; }
</style>
