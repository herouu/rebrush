<script lang="ts" setup>
import '../common/style.scss'
import { ArrowUp } from 'lucide'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import RButton from '../button/index.vue'
import RIcon from '../icon/index.vue'

defineOptions({ name: 'RBacktop' })

const {
  right = 40,
  bottom = 40,
  visibilityHeight = 200,
  target,
} = defineProps<{
  /** Right distance (px). */
  right?: number,
  /** Bottom distance (px). */
  bottom?: number,
  /** Scroll height to show. */
  visibilityHeight?: number,
  /** Scroll target selector. */
  target?: string,
}>()

const emit = defineEmits<{ (event: 'click', value: MouseEvent): void }>()
defineSlots<{ default?: (props: {}) => any }>()

const visible = ref(false)
let el: HTMLElement | Window | null = null

function getTarget(): HTMLElement | Window {
  if (target) {
    const node = document.querySelector(target)
    if (node instanceof HTMLElement) return node
  }
  return window
}

function getScrollTop(t: HTMLElement | Window) {
  return t instanceof Window ? window.scrollY : t.scrollTop
}

function handleScroll() {
  if (!el) return
  visible.value = getScrollTop(el) >= visibilityHeight
}

function scrollToTop(event: MouseEvent) {
  if (!el) return
  if (el instanceof Window) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    el.scrollTo({ top: 0, behavior: 'smooth' })
  }
  emit('click', event)
}

onMounted(() => {
  el = getTarget()
  el.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onBeforeUnmount(() => {
  el?.removeEventListener('scroll', handleScroll)
})

const style = computed(() => ({ right: `${right}px`, bottom: `${bottom}px` }))
</script>

<template>
  <div v-if="visible" class="r-backtop" :style="style">
    <slot>
      <RButton class="r-backtop__button" aria-label="Back to top" @click="scrollToTop">
        <RIcon :icon="ArrowUp" />
      </RButton>
    </slot>
  </div>
</template>

<style lang="scss">
.r-backtop {
  position: fixed;
  z-index: var(--r-common-overlay-z-index);
}
.r-backtop__button {
  width: 40px;
  height: 40px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
