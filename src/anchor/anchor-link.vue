<script lang="ts" setup>
import '../common/style.scss'
import { computed, inject, watchEffect } from 'vue'
import { anchorInjection } from './utils'

defineOptions({
  name: 'RAnchorLink',
})

const {
  href,
  target,
  title,
} = defineProps<{
  /** Anchor link address. */
  href: string,
  /** Target window for opening the link. */
  target?: string,
  /** Text of the anchor link. */
  title?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the anchor link is clicked. */
  (event: 'click', value: MouseEvent): void,
}>()

defineSlots<{
  /** Text of the anchor link. */
  default?: (props: {}) => any,
}>()

const anchor = inject(anchorInjection, undefined)

watchEffect(onInvalidate => {
  if (!anchor) return
  anchor.register(href)
  onInvalidate(() => {
    anchor.unregister(href)
  })
})

const active = computed(() => anchor?.active.value === href)

function onClick(event: MouseEvent) {
  emit('click', event)
  if (target || !href.startsWith('#')) return
  event.preventDefault()
  anchor?.scrollTo(href)
}
</script>

<template>
  <a
    :href="href"
    :target="target"
    :class="['r-anchor-link', { 'is-active': active }]"
    @click="onClick"
  >
    <slot>{{ title }}</slot>
  </a>
</template>

<style lang="scss">
.r-anchor-link {
  color: var(--r-common-text-color, var(--r-common-color));
  text-decoration: none;
  opacity: 0.8;
  &:hover,
  &.is-active {
    opacity: 1;
    text-decoration: underline;
  }
}
</style>
