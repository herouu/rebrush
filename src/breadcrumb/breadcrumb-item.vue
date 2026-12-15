<script lang="ts" setup>
import '../common/style.scss'
import RLink from '../link/index.vue'

defineOptions({ name: 'RBreadcrumbItem' })

const { separator = '/', to } = defineProps<{
  /** Separator character. */
  separator?: string,
  /** Link target. */
  to?: string,
}>()

defineSlots<{ default?: (props: {}) => any }>()
</script>

<template>
  <span class="r-breadcrumb-item">
    <RLink v-if="to" :href="to" class="r-breadcrumb-item__inner is-link"><slot></slot></RLink>
    <span v-else class="r-breadcrumb-item__inner"><slot></slot></span>
    <span class="r-breadcrumb-item__separator" role="presentation">{{ separator }}</span>
  </span>
</template>

<style lang="scss">
.r-breadcrumb-item { display: inline-flex; align-items: center; gap: 6px; color: var(--r-common-text-color); }
.r-breadcrumb-item__inner.is-link { color: var(--r-common-primary-color); }
.r-breadcrumb-item__separator { opacity: 0.6; margin-inline-start: 2px; }
.r-breadcrumb-item:last-child .r-breadcrumb-item__separator { display: none; }
.r-breadcrumb-item:last-child .r-breadcrumb-item__inner { font-weight: 600; }
</style>
