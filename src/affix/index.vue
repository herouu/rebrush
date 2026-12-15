<script lang="ts" setup>
import '../common/style.scss'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'RAffix' })

const {
  offset = 0,
  position = 'top',
  zIndex = 100,
} = defineProps<{
  /** Offset distance. */
  offset?: number,
  /** Affix position. */
  position?: 'top' | 'bottom',
  /** z-index when affixed. */
  zIndex?: number,
}>()

defineSlots<{ default?: (props: {}) => any }>()

const root = ref<HTMLElement | null>(null)
const fixed = ref(false)
const width = ref(0)
const height = ref(0)
const left = ref(0)

function update() {
  if (!root.value) return
  const rect = root.value.getBoundingClientRect()
  width.value = rect.width
  height.value = rect.height
  left.value = rect.left
  fixed.value = position === 'top' ? rect.top <= offset : (window.innerHeight - rect.bottom <= offset)
}

onMounted(() => {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})

const affixStyle = computed(() => {
  if (!fixed.value) return undefined
  return {
    position: 'fixed' as const,
    [position]: `${offset}px`,
    left: `${left.value}px`,
    width: `${width.value}px`,
    zIndex,
  }
})
const placeholderStyle = computed(() => (fixed.value ? { width: `${width.value}px`, height: `${height.value}px` } : undefined))
</script>

<template>
  <div ref="root" class="r-affix">
    <div v-if="fixed" :style="placeholderStyle"></div>
    <div :style="affixStyle">
      <slot></slot>
    </div>
  </div>
</template>
