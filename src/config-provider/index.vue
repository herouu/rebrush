<script lang="ts" setup>
import '../common/style.scss'
import { provide, toRef } from 'vue'
import { configProviderInjection } from './utils'

defineOptions({
  name: 'RConfigProvider',
})

const {
  locale,
  size,
  zIndex,
} = defineProps<{
  /** Locale identifier provided to child components. */
  locale?: string,
  /** Default size provided to child components. */
  size?: 'small' | 'large' | 'medium' | (string & {}),
  /** Base z-index provided to child components. */
  zIndex?: number,
}>()

defineSlots<{
  /** Content of the config provider. */
  default?: (props: {}) => any,
}>()

provide(configProviderInjection, {
  size: toRef(() => size),
  locale: toRef(() => locale),
  zIndex: toRef(() => zIndex),
})
</script>

<template>
  <slot></slot>
</template>
