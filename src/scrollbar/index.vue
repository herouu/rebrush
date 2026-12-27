<script lang="ts" setup>
import '../common/style.scss'
import { useResizeObserver } from '@vueuse/core'
import type { CSSProperties } from 'vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useSlots, useTemplateRef, watch } from 'vue'

defineOptions({
  name: 'RScrollbar',
})

const {
  always = false,
  ariaLabel,
  ariaOrientation,
  distance = 0,
  height,
  id,
  mask = false,
  maxHeight,
  minSize = 20,
  native = false,
  noresize = false,
  role,
  tabindex,
  tag = 'div',
  viewClass,
  viewStyle,
  wrapClass,
  wrapStyle,
} = defineProps<{
  /** Whether to always show the scrollbar. */
  always?: boolean,
  /** Accessibility label of the scroll view. */
  ariaLabel?: string,
  /** Accessibility orientation of the scroll view. */
  ariaOrientation?: 'horizontal' | 'vertical',
  /** Distance to the edge in pixels that triggers the `end-reached` event. */
  distance?: number,
  /** Height of the scrollbar container. */
  height?: string | number,
  /** Native id attribute of the view. */
  id?: string,
  /** Gradient masks indicating available scroll directions. Pass `true` for all edges. */
  mask?: boolean | 'top' | 'bottom' | 'left' | 'right',
  /** Maximum height of the scrollbar container. */
  maxHeight?: string | number,
  /**
   * Minimum size of the scrollbar thumb in pixels.
   * @default 20
   */
  minSize?: number,
  /** Whether to use the native scrollbar style. */
  native?: boolean,
  /** Whether to skip observing container size changes. */
  noresize?: boolean,
  /** Native role attribute of the view. */
  role?: string,
  /** Native tabindex attribute of the wrap container. */
  tabindex?: number | string,
  /**
   * HTML tag of the view element.
   * @default 'div'
   */
  tag?: string,
  /** Class of the view element. */
  viewClass?: string,
  /** Style of the view element. */
  viewStyle?: CSSProperties | string,
  /** Class of the wrap element. */
  wrapClass?: string,
  /** Style of the wrap element. */
  wrapStyle?: CSSProperties | string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when scrolling ends at an edge. */
  (event: 'end-reached', direction: 'top' | 'bottom' | 'left' | 'right'): void,
  /** Callback function triggered when the scroll position is changed. */
  (event: 'scroll', payload: { scrollLeft: number, scrollTop: number }): void,
}>()

defineSlots<{
  /** Content of the scrollbar. */
  default?: (props: {}) => any,
}>()

const slots = useSlots()

const wrap = useTemplateRef<HTMLElement>('wrap')
const hovered = ref(false)
const dragging = ref(false)
const scrolling = ref(false)

const scrollLeft = ref(0)
const scrollTop = ref(0)
const clientWidth = ref(0)
const clientHeight = ref(0)
const scrollWidth = ref(0)
const scrollHeight = ref(0)

const overflowX = computed(() => scrollWidth.value > clientWidth.value + 1)
const overflowY = computed(() => scrollHeight.value > clientHeight.value + 1)

const thumbWidth = computed(() => {
  if (!overflowX.value || clientWidth.value <= 0) return 0
  return Math.max(minSize, clientWidth.value * (clientWidth.value / scrollWidth.value))
})

const thumbHeight = computed(() => {
  if (!overflowY.value || clientHeight.value <= 0) return 0
  return Math.max(minSize, clientHeight.value * (clientHeight.value / scrollHeight.value))
})

const thumbLeft = computed(() => {
  if (!overflowX.value || clientWidth.value <= 0) return 0
  const track = Math.max(clientWidth.value, 1)
  const maxScroll = Math.max(scrollWidth.value - clientWidth.value, 1)
  return (scrollLeft.value / maxScroll) * (track - thumbWidth.value)
})

const thumbTop = computed(() => {
  if (!overflowY.value || clientHeight.value <= 0) return 0
  const track = Math.max(clientHeight.value, 1)
  const maxScroll = Math.max(scrollHeight.value - clientHeight.value, 1)
  return (scrollTop.value / maxScroll) * (track - thumbHeight.value)
})

const visible = computed(() => always || hovered.value || dragging.value || scrolling.value)

const maskState = computed(() => {
  if (!mask) return { top: false, bottom: false, left: false, right: false }
  const all = mask === true
  return {
    top: (all || mask === 'top') && scrollTop.value > 1,
    bottom: (all || mask === 'bottom') && scrollTop.value < scrollHeight.value - clientHeight.value - 1,
    left: (all || mask === 'left') && scrollLeft.value > 1,
    right: (all || mask === 'right') && scrollLeft.value < scrollWidth.value - clientWidth.value - 1,
  }
})

const wrapSizeStyle = computed<CSSProperties>(() => ({
  height: typeof height === 'number' ? `${height}px` : height,
  maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
}))

function update() {
  const el = wrap.value
  if (!el) return
  clientWidth.value = el.clientWidth
  clientHeight.value = el.clientHeight
  scrollWidth.value = el.scrollWidth
  scrollHeight.value = el.scrollHeight
  scrollLeft.value = el.scrollLeft
  scrollTop.value = el.scrollTop
}

let scrollTimer: ReturnType<typeof setTimeout> | undefined
const reached = { top: false, bottom: false, left: false, right: false }

function checkEndReached() {
  const el = wrap.value
  if (!el) return
  const verticalMax = Math.max(el.scrollHeight - el.clientHeight, 0)
  const horizontalMax = Math.max(el.scrollWidth - el.clientWidth, 0)
  const states = {
    top: el.scrollTop <= distance,
    bottom: el.scrollTop >= verticalMax - distance,
    left: el.scrollLeft <= distance,
    right: el.scrollLeft >= horizontalMax - distance,
  }
  for (const direction of ['top', 'bottom', 'left', 'right'] as const) {
    if (states[direction] && !reached[direction] && (direction === 'top' ? el.scrollTop > 0 : direction === 'bottom' ? verticalMax > 0 : direction === 'left' ? el.scrollLeft > 0 : horizontalMax > 0)) {
      emit('end-reached', direction)
    }
    reached[direction] = states[direction]
  }
}

function handleScroll() {
  update()
  scrolling.value = true
  if (scrollTimer) clearTimeout(scrollTimer)
  scrollTimer = setTimeout(() => {
    scrolling.value = false
  }, 500)
  emit('scroll', { scrollLeft: scrollLeft.value, scrollTop: scrollTop.value })
  checkEndReached()
}

function onScrollEvent() {
  handleScroll()
}

function setScrollTop(value: number) {
  const el = wrap.value
  if (!el) return
  el.scrollTop = value
}

function setScrollLeft(value: number) {
  const el = wrap.value
  if (!el) return
  el.scrollLeft = value
}

function scrollTo(options: ScrollToOptions | number, y?: number) {
  const el = wrap.value
  if (!el) return
  if (typeof options === 'number') {
    el.scrollTo(options, y ?? 0)
  } else {
    el.scrollTo(options)
  }
}

let dragCleanup: (() => void) | undefined

function startDrag(axis: 'x' | 'y', event: PointerEvent) {
  const el = wrap.value
  if (!el || event.button !== 0) return
  event.preventDefault()
  dragging.value = true
  const startClient = axis === 'x' ? event.clientX : event.clientY
  const startScroll = axis === 'x' ? el.scrollLeft : el.scrollTop
  const trackSize = axis === 'x' ? clientWidth.value : clientHeight.value
  const thumbSize = axis === 'x' ? thumbWidth.value : thumbHeight.value
  const maxScroll = axis === 'x'
    ? el.scrollWidth - el.clientWidth
    : el.scrollHeight - el.clientHeight
  const available = Math.max(trackSize - thumbSize, 1)

  const onMove = (moveEvent: PointerEvent) => {
    const offset = (axis === 'x' ? moveEvent.clientX : moveEvent.clientY) - startClient
    const next = startScroll + (offset / available) * maxScroll
    if (axis === 'x') {
      el.scrollLeft = next
    } else {
      el.scrollTop = next
    }
  }
  const onUp = () => {
    dragging.value = false
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    dragCleanup = undefined
    update()
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  dragCleanup = onUp
}

function onTrackPointerDown(axis: 'x' | 'y', event: PointerEvent) {
  const el = wrap.value
  const target = event.currentTarget as HTMLElement
  if (!el || event.target !== target) return
  const rect = target.getBoundingClientRect()
  if (axis === 'x') {
    const ratio = (event.clientX - rect.left - thumbWidth.value / 2) / Math.max(rect.width - thumbWidth.value, 1)
    el.scrollLeft = ratio * (el.scrollWidth - el.clientWidth)
  } else {
    const ratio = (event.clientY - rect.top - thumbHeight.value / 2) / Math.max(rect.height - thumbHeight.value, 1)
    el.scrollTop = ratio * (el.scrollHeight - el.clientHeight)
  }
}

if (!noresize) {
  useResizeObserver(wrap, () => {
    update()
  })
}

let contentObserver: MutationObserver | undefined

onMounted(() => {
  update()
  if (wrap.value && typeof MutationObserver !== 'undefined') {
    contentObserver = new MutationObserver(() => {
      update()
    })
    contentObserver.observe(wrap.value, {
      childList: true,
      subtree: true,
      characterData: true,
    })
  }
})

watch(() => slots.default?.(), () => {
  nextTick(update)
})

onBeforeUnmount(() => {
  if (scrollTimer) clearTimeout(scrollTimer)
  dragCleanup?.()
  contentObserver?.disconnect()
})

defineExpose({
  handleScroll,
  scrollTo,
  setScrollLeft,
  setScrollTop,
  update,
  wrapRef: wrap,
})
</script>

<template>
  <div
    :class="[
      'r-scrollbar',
      {
        'is-always': always,
        'is-dragging': dragging,
        'is-native': native,
        'is-visible': visible,
      },
    ]"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <div
      ref="wrap"
      :class="['r-scrollbar__wrap', wrapClass]"
      :style="[wrapSizeStyle, wrapStyle]"
      tabindex="0"
      @scroll="onScrollEvent"
    >
      <component
        :is="tag"
        :id="id"
        :class="['r-scrollbar__view', viewClass]"
        :style="viewStyle"
        :role="role"
        :aria-label="ariaLabel"
        :aria-orientation="ariaOrientation"
        :tabindex="tabindex"
      >
        <slot></slot>
      </component>
    </div>
    <template v-if="!native">
      <div
        v-if="overflowY"
        class="r-scrollbar__bar is-vertical"
        @pointerdown="onTrackPointerDown('y', $event)"
      >
        <div
          class="r-scrollbar__thumb"
          :style="{ height: `${thumbHeight}px`, transform: `translateY(${thumbTop}px)` }"
          @pointerdown.stop="startDrag('y', $event)"
        ></div>
      </div>
      <div
        v-if="overflowX"
        class="r-scrollbar__bar is-horizontal"
        @pointerdown="onTrackPointerDown('x', $event)"
      >
        <div
          class="r-scrollbar__thumb"
          :style="{ width: `${thumbWidth}px`, transform: `translateX(${thumbLeft}px)` }"
          @pointerdown.stop="startDrag('x', $event)"
        ></div>
      </div>
    </template>
    <div v-if="mask && maskState.top" class="r-scrollbar__mask is-top"></div>
    <div v-if="mask && maskState.bottom" class="r-scrollbar__mask is-bottom"></div>
    <div v-if="mask && maskState.left" class="r-scrollbar__mask is-left"></div>
    <div v-if="mask && maskState.right" class="r-scrollbar__mask is-right"></div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-scrollbar {
  --r-scrollbar-size: 6px;
  --r-scrollbar-color: var(--r-common-comment-color);
  position: relative;
  display: block;
  min-inline-size: 0;
  overflow: hidden;
  &__wrap {
    max-block-size: 100%;
    overflow: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  &.is-native &__wrap {
    scrollbar-width: auto;
    &::-webkit-scrollbar {
      display: initial;
    }
  }
  &__view {
    display: block;
  }
  &__bar {
    position: absolute;
    z-index: 1;
    border-radius: calc(var(--r-scrollbar-size) / 2);
    opacity: 0;
    transition: opacity 0.2s;
    &.is-vertical {
      inset-block: 0;
      inset-inline-end: 2px;
      inline-size: var(--r-scrollbar-size);
    }
    &.is-horizontal {
      inset-block-end: 2px;
      inset-inline: 0;
      block-size: var(--r-scrollbar-size);
    }
  }
  &.is-visible &__bar {
    opacity: 1;
  }
  &__thumb {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    background: var(--r-scrollbar-color);
    border-radius: calc(var(--r-scrollbar-size) / 2);
    cursor: pointer;
    user-select: none;
    .is-horizontal & {
      inset-block-start: 0;
      block-size: 100%;
    }
    .is-vertical & {
      inset-inline-start: 0;
      inline-size: 100%;
    }
  }
  &__mask {
    position: absolute;
    z-index: 2;
    transition: opacity 0.2s;
    pointer-events: none;
    &.is-top {
      inset-block-start: 0;
      inset-inline: 0;
      block-size: 40px;
      background: linear-gradient(to bottom, var(--r-common-background-color), transparent);
    }
    &.is-bottom {
      inset-block-end: 0;
      inset-inline: 0;
      block-size: 40px;
      background: linear-gradient(to top, var(--r-common-background-color), transparent);
    }
    &.is-left {
      inset-block: 0;
      inset-inline-start: 0;
      inline-size: 40px;
      background: linear-gradient(to right, var(--r-common-background-color), transparent);
    }
    &.is-right {
      inset-block: 0;
      inset-inline-end: 0;
      inline-size: 40px;
      background: linear-gradient(to left, var(--r-common-background-color), transparent);
    }
  }
}
</style>
