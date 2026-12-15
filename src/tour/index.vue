<script lang="ts" setup>
import '../common/style.scss'
import { X } from 'lucide'
import type { CSSProperties } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import RButton from '../button/index.vue'
import { useList } from '../common/list'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import { stepsInjection } from './utils'

defineOptions({
  name: 'RTour',
})

const {
  closable = true,
  current = 0,
  mask = true,
  open = false,
} = defineProps<{
  /** Whether to display the close button. */
  closable?: boolean,
  /** Index of the current step. */
  current?: number,
  /** Whether to display the mask. */
  mask?: boolean,
  /** Whether to display the tour. */
  open?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when visibility is changed. */
  (event: 'update:open', value: typeof open): void,
  /** Callback function triggered when the current step is changed. */
  (event: 'update:current', value: typeof current): void,
  /** Callback function triggered when the current step is changed. */
  (event: 'change', current: number): void,
  /** Callback function triggered when the tour is closed. */
  (event: 'close'): void,
  /** Callback function triggered when the tour is finished. */
  (event: 'finish'): void,
}>()

defineSlots<{
  /** Tour steps. */
  default?: (props: {}) => any,
}>()

const steps = useList(stepsInjection)

const internalOpen = useLocal({
  get: () => open,
  set: value => {
    emit('update:open', value)
  },
})

const internalCurrent = useLocal({
  get: () => current,
  set: value => {
    emit('update:current', value)
  },
})

const step = computed(() => steps.value[internalCurrent.value])
const isLast = computed(() => internalCurrent.value >= steps.value.length - 1)

const targetRect = ref<DOMRect | null>(null)

function updateRect() {
  if (typeof document === 'undefined' || !internalOpen.value) return
  const target = step.value?.props.target
  if (!target) {
    targetRect.value = null
    return
  }
  const element = target.startsWith('#') || target.startsWith('.') || target.includes(' ')
    ? document.querySelector(target)
    : document.querySelector(`#${target}`)
  targetRect.value = element ? element.getBoundingClientRect() : null
}

watchEffect(() => {
  void internalOpen.value
  void internalCurrent.value
  void step.value
  updateRect()
})

function onViewportChange() {
  updateRect()
}

onMounted(() => {
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})

const cardStyle = computed<CSSProperties>(() => {
  const rect = targetRect.value
  if (!rect) {
    return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
  }
  const placement = step.value?.props.placement ?? 'bottom'
  const gap = 12
  switch (placement) {
    case 'top':
      return { left: `${rect.left + rect.width / 2}px`, top: `${rect.top - gap}px`, transform: 'translate(-50%, -100%)' }
    case 'left':
      return { left: `${rect.left - gap}px`, top: `${rect.top + rect.height / 2}px`, transform: 'translate(-100%, -50%)' }
    case 'right':
      return { left: `${rect.right + gap}px`, top: `${rect.top + rect.height / 2}px`, transform: 'translate(0, -50%)' }
    default:
      return { left: `${rect.left + rect.width / 2}px`, top: `${rect.bottom + gap}px`, transform: 'translate(-50%, 0)' }
  }
})

const highlightStyle = computed<CSSProperties>(() => {
  const rect = targetRect.value
  if (!rect) return {}
  return {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  }
})

function finish() {
  emit('finish')
  internalOpen.value = false
  emit('close')
}

function close() {
  internalOpen.value = false
  emit('close')
}

function prev() {
  if (internalCurrent.value <= 0) return
  internalCurrent.value -= 1
  emit('change', internalCurrent.value)
}

function next() {
  if (isLast.value) {
    finish()
    return
  }
  internalCurrent.value += 1
  emit('change', internalCurrent.value)
}
</script>

<template>
  <Teleport to="body">
    <template v-if="internalOpen">
      <div v-if="mask && !targetRect" class="r-tour__mask"></div>
      <div
        v-if="mask && targetRect"
        class="r-tour__highlight"
        :style="highlightStyle"
      ></div>
      <div v-if="step" class="r-tour__card" :style="cardStyle" role="dialog" aria-modal="true">
        <button v-if="closable" type="button" class="r-tour__close" aria-label="Close" @click="close">
          <RIcon :icon="X" />
        </button>
        <div v-if="step.slots.title || step.props.title" class="r-tour__title">
          <component :is="step.slots.title" v-if="step.slots.title"></component>
          <template v-else>{{ step.props.title }}</template>
        </div>
        <div class="r-tour__content">
          <component :is="step.slots.default" v-if="step.slots.default"></component>
          <component :is="step.slots.description" v-else-if="step.slots.description"></component>
          <template v-else>{{ step.props.description }}</template>
        </div>
        <footer class="r-tour__footer">
          <span class="r-tour__counter">{{ internalCurrent + 1 }} / {{ steps.length }}</span>
          <RButton size="small" :disabled="internalCurrent <= 0" @click="prev">Prev</RButton>
          <RButton size="small" color="primary" @click="next">{{ isLast ? 'Finish' : 'Next' }}</RButton>
        </footer>
      </div>
    </template>
  </Teleport>
</template>

<style lang="scss">
@use '../common/_reset';

.r-tour {
  &__mask {
    position: fixed;
    z-index: 2000;
    inset: 0;
    background: rgb(0 0 0 / 45%);
  }
  &__highlight {
    position: fixed;
    z-index: 2001;
    pointer-events: none;
    box-shadow: 0 0 0 9999px rgb(0 0 0 / 45%);
  }
  &__card {
    position: fixed;
    z-index: 2002;
    box-sizing: border-box;
    inline-size: min(320px, 90vw);
    padding: 12px;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
    color: var(--r-common-color);
  }
  &__close {
    @include reset.button;
    position: absolute;
    inset-block-start: 8px;
    inset-inline-end: 8px;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &__title {
    font-weight: bold;
    margin-block-end: 4px;
    padding-inline-end: 20px;
  }
  &__content {
    margin-block-end: 8px;
    opacity: 0.9;
  }
  &__footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
  }
  &__counter {
    margin-inline-end: auto;
    font-size: var(--r-common-small-font-size);
    opacity: 0.7;
  }
}
</style>
