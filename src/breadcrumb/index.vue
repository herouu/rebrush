<script lang="ts" setup>
import '../common/style.scss'
import { ChevronRight } from 'lucide'
import RIcon from '../icon/index.vue'
import RSpace from '../space/index.vue'

defineOptions({ name: 'RBreadcrumb' })
const { separator = '/' } = defineProps<{ separator?: string }>()
defineSlots<{ default?: (props: {}) => any }>()
</script>

<template>
  <RSpace tag="nav" aria-label="Breadcrumb" class="r-breadcrumb" :gap="6" align="center" wrap>
    <slot></slot>
  </RSpace>
</template>

<style lang="scss">
.r-breadcrumb { font-size: var(--r-common-font-size); }
</style>
