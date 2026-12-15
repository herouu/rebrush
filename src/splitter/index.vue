<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useList } from '../common/list'
import { useLocal } from '../common/utils'
import { panelsInjection } from './utils'

defineOptions({
  name: 'RSplitter',
})

const {
  direction = 'horizontal',
  modelValue,
} = defineProps<{
  /**
   * Split direction.
   * @default 'horizontal'
   */
  direction?: 'horizontal' | 'vertical',
  /** Sizes of the panels in percentages. */
  modelValue?: number[],
}>()

const emit = defineEmits<{
  /** Callback function triggered when the panel sizes are changed. */
  (event: 'update:modelValue', value: number[]): void,
  /** Callback function triggered when a drag starts. */
  (event: 'resizeStart', index: number, sizes: number[]): void,
  /** Callback function triggered when resizing. */
  (event: 'resize', index: number, sizes: number[]): void,
  /** Callback function triggered when a drag ends. */
  (event: 'resizeEnd', index: number, sizes: number[]): void,
}>()

defineSlots<{
  /** Splitter panels. */
  default?: (props: {}) => any,
}>()

const panels = useList(panelsInjection)
const container = ref<HTMLElement | null>(null)

const internalSizes = useLocal({
  get: () => modelValue,
  set: value => {
    if (value) emit('update:modelValue', value)
  },
})

function equalSizes(count: number) {
  if (count <= 0) return []
  const size = 100 / count
  return Array.from({ length: count }, () => size)
}

const sizes = ref<number[]>([])

watch(
  [() => panels.value.length, () => internalSizes.value],
  ([count, value]) => {
    if (value && value.length === count) {
      sizes.value = [...value]
    } else if (sizes.value.length !== count) {
      sizes.value = equalSizes(count)
    }
  },
  { immediate: true, deep: true },
)

const containerStyle = computed<CSSProperties>(() => ({
  flexDirection: direction === 'horizontal' ? 'row' : 'column',
}))

function panelStyle(index: number): CSSProperties {
  return {
    flexBasis: `${sizes.value[index] ?? 0}%`,
    flexGrow: 0,
    flexShrink: 0,
  }
}

let dragging: {
  index: number,
  startPos: number,
  startSizes: number[],
  containerSize: number,
} | null = null

function onDividerDown(index: number, event: PointerEvent) {
  event.preventDefault()
  if (panels.value[index]?.props.resizable === false || panels.value[index + 1]?.props.resizable === false) return
  const el = container.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  dragging = {
    index,
    startPos: direction === 'horizontal' ? event.clientX : event.clientY,
    startSizes: [...sizes.value],
    containerSize: direction === 'horizontal' ? rect.width : rect.height,
  }
  emit('resizeStart', index, [...sizes.value])
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging || dragging.containerSize <= 0) return
  const currentPos = direction === 'horizontal' ? event.clientX : event.clientY
  const deltaPercent = ((currentPos - dragging.startPos) / dragging.containerSize) * 100
  const { index, startSizes } = dragging
  const first = startSizes[index]
  const second = startSizes[index + 1]
  const pairTotal = first + second
  const minFirst = 8
  const minSecond = 8
  const nextFirst = Math.min(Math.max(first + deltaPercent, minFirst), pairTotal - minSecond)
  const next = [...startSizes]
  next[index] = nextFirst
  next[index + 1] = pairTotal - nextFirst
  sizes.value = next
  internalSizes.value = next
  emit('resize', index, next)
}

function onPointerUp() {
  if (dragging) {
    emit('resizeEnd', dragging.index, [...sizes.value])
  }
  dragging = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
})
</script>

<template>
  <div ref="container" :class="['r-splitter', `is-${direction}`]" :style="containerStyle">
    <template v-for="(item, index) in panels" :key="index">
      <div class="r-splitter__panel" :style="panelStyle(index)">
        <component :is="item.slots.default" v-if="item.slots.default"></component>
      </div>
      <div
        v-if="index < panels.length - 1"
        class="r-splitter__bar"
        role="separator"
        :aria-orientation="direction === 'horizontal' ? 'vertical' : 'horizontal'"
        @pointerdown="onDividerDown(index, $event)"
      ></div>
    </template>
  </div>
</template>

<style lang="scss">
.r-splitter {
  display: flex;
  inline-size: 100%;
  block-size: 100%;
  &__panel {
    min-inline-size: 0;
    min-block-size: 0;
    overflow: auto;
  }
  &__bar {
    flex: none;
    background: color-mix(in srgb, var(--r-common-color) 20%, transparent);
    touch-action: none;
  }
  &.is-horizontal > &__bar {
    inline-size: 6px;
    cursor: col-resize;
  }
  &.is-vertical > &__bar {
    block-size: 6px;
    cursor: row-resize;
  }
}
</style>
