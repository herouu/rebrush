<script lang="ts" setup>
import '../common/style.scss'
defineOptions({ name: 'RFooter' })
const { height, tag = 'footer' } = defineProps<{ height?: string, tag?: string }>()
defineSlots<{ default?: (props: {}) => any }>()
</script>
<template>
  <component :is="tag" class="r-footer" :style="height ? { height } : undefined"><slot></slot></component>
</template>
<style lang="scss">
.r-footer { padding: var(--r-common-box-padding-block) var(--r-common-box-padding-inline); box-sizing: border-box; }
</style>
