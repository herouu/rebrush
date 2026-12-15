<script lang="ts" setup>
import '../common/style.scss'
defineOptions({ name: 'RAside' })
const { width = '200px', tag = 'aside' } = defineProps<{ width?: string, tag?: string }>()
defineSlots<{ default?: (props: {}) => any }>()
</script>
<template>
  <component :is="tag" class="r-aside" :style="{ width }"><slot></slot></component>
</template>
<style lang="scss">
.r-aside { box-sizing: border-box; overflow: auto; }
</style>
