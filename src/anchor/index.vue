<script lang="ts" setup>
import '../common/style.scss'
import { computed, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { anchorInjection } from './utils'

defineOptions({
  name: 'RAnchor',
})

const {
  bound = 15,
  direction = 'vertical',
  offset = 0,
} = defineProps<{
  /**
   * Trigger offset when the anchor reaches the bound.
   * @default 15
   */
  bound?: number,
  /**
   * Direction of the anchor list.
   * @default 'vertical'
   */
  direction?: 'vertical' | 'horizontal',
  /**
   * Offset distance from the top of the container.
   * @default 0
   */
  offset?: number,
}>()

const emit = defineEmits<{
  /** Callback function triggered when an anchor link is selected. */
  (event: 'select', href: string): void,
}>()

defineSlots<{
  /** Content of the anchor. */
  default?: (props: {}) => any,
}>()

const active = ref('')

const links: string[] = []

function register(href: string) {
  if (!links.includes(href)) links.push(href)
}

function unregister(href: string) {
  const index = links.indexOf(href)
  if (index !== -1) links.splice(index, 1)
}

function updateActive() {
  if (typeof document === 'undefined') return
  let current = ''
  for (const href of links) {
    if (!href.startsWith('#')) continue
    const element = document.querySelector(href)
    if (!element) continue
    const rect = element.getBoundingClientRect()
    if (rect.top <= offset + bound) {
      current = href
    }
  }
  active.value = current || links.find(href => href.startsWith('#')) || ''
}

function scrollTo(href: string) {
  active.value = href
  emit('select', href)
  if (typeof document === 'undefined' || !href.startsWith('#')) return
  const element = document.querySelector(href)
  if (!element) return
  const top = element.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

provide(anchorInjection, {
  active,
  register,
  unregister,
  scrollTo,
})

function onScroll() {
  updateActive()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateActive()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

const classList = computed(() => [`r-anchor--${direction}`])
</script>

<template>
  <nav class="r-anchor" :class="classList">
    <slot></slot>
  </nav>
</template>

<style lang="scss">
.r-anchor {
  display: flex;
  gap: 4px;
  &--vertical {
    flex-direction: column;
  }
  &--horizontal {
    flex-direction: row;
    align-items: center;
  }
}
</style>
