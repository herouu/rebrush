<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft, ChevronRight } from 'lucide'
import { computed, ref, watch, watchEffect } from 'vue'
import RIcon from '../icon/index.vue'
import { useList } from '../common/list'
import { itemsInjection } from './utils'

defineOptions({
  name: 'RCarousel',
})

const {
  arrow = 'hover',
  autoplay = true,
  height = '300px',
  indicatorPosition = '',
  initialIndex = 0,
  interval = 3000,
  loop = true,
  trigger = 'click',
} = defineProps<{
  /**
   * When arrows are displayed.
   * @default 'hover'
   */
  arrow?: 'always' | 'hover' | 'never',
  /**
   * Whether to autoplay.
   * @default true
   */
  autoplay?: boolean,
  /**
   * Height of the carousel.
   * @default '300px'
   */
  height?: string,
  /**
   * Position of the indicators.
   * @default ''
   */
  indicatorPosition?: '' | 'outside' | 'none',
  /**
   * Index of the initial active item.
   * @default 0
   */
  initialIndex?: number,
  /**
   * Interval of autoplay in milliseconds.
   * @default 3000
   */
  interval?: number,
  /**
   * Whether to loop.
   * @default true
   */
  loop?: boolean,
  /**
   * How to trigger indicator switching.
   * @default 'click'
   */
  trigger?: 'click' | 'hover',
}>()

const emit = defineEmits<{
  /** Callback function triggered when the active item is changed. */
  (event: 'change', currentIndex: number, prevIndex: number): void,
}>()

defineSlots<{
  /** Carousel items. */
  default?: (props: {}) => any,
}>()

const items = useList(itemsInjection)
const active = ref(initialIndex)
const paused = ref(false)

watch(() => items.value.length, length => {
  if (!length) {
    active.value = 0
  } else if (active.value >= length) {
    active.value = length - 1
  }
})

function setActive(index: number) {
  const length = items.value.length
  if (!length) return
  const next = loop
    ? ((index % length) + length) % length
    : Math.min(Math.max(index, 0), length - 1)
  if (next === active.value) return
  const previous = active.value
  active.value = next
  emit('change', next, previous)
}

function prev() {
  setActive(active.value - 1)
}

function next() {
  setActive(active.value + 1)
}

watchEffect(onInvalidate => {
  if (!autoplay || paused.value || items.value.length < 2) return
  const timer = setInterval(() => {
    next()
  }, interval)
  onInvalidate(() => {
    clearInterval(timer)
  })
})

const showIndicators = computed(() => indicatorPosition !== 'none' && items.value.length > 1)
const showArrows = computed(() => arrow !== 'never' && items.value.length > 1)
</script>

<template>
  <div
    class="r-carousel"
    :class="[`is-arrows-${arrow}`, { 'is-indicators-outside': indicatorPosition === 'outside' }]"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <div class="r-carousel__stage" :style="{ height }">
      <div
        v-for="(item, index) in items"
        v-show="index === active"
        :key="index"
        class="r-carousel__item"
      >
        <component :is="item.slots.default"></component>
      </div>
      <template v-if="showArrows">
        <button type="button" class="r-carousel__arrow is-left" aria-label="Previous" @click="prev">
          <RIcon :icon="ChevronLeft" />
        </button>
        <button type="button" class="r-carousel__arrow is-right" aria-label="Next" @click="next">
          <RIcon :icon="ChevronRight" />
        </button>
      </template>
    </div>
    <div v-if="showIndicators" class="r-carousel__indicators">
      <button
        v-for="(item, index) in items"
        :key="index"
        type="button"
        class="r-carousel__indicator"
        :class="{ 'is-active': index === active }"
        :aria-label="item.label ? String(item.label) : `Slide ${index + 1}`"
        :aria-current="index === active ? 'true' : undefined"
        @click="trigger === 'click' && setActive(index)"
        @mouseenter="trigger === 'hover' && setActive(index)"
      ></button>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-carousel {
  position: relative;
  &__stage {
    position: relative;
    overflow: hidden;
  }
  &__item {
    block-size: 100%;
  }
  &__arrow {
    @include reset.button;
    position: absolute;
    inset-block-start: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
    color: var(--r-common-color);
    cursor: pointer;
    transform: translateY(-50%);
    &.is-left {
      inset-inline-start: 8px;
    }
    &.is-right {
      inset-inline-end: 8px;
    }
  }
  &.is-arrows-hover &__arrow {
    opacity: 0;
    transition: opacity 0.15s;
  }
  &.is-arrows-hover:hover &__arrow {
    opacity: 1;
  }
  &__indicators {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-block-start: 8px;
  }
  &__indicator {
    @include reset.button;
    inline-size: 8px;
    block-size: 8px;
    border: 1px solid var(--r-common-color);
    border-radius: 50%;
    cursor: pointer;
    &.is-active {
      background: var(--r-common-color);
    }
  }
}
</style>
