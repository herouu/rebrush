<script lang="ts" setup>
import '../common/style.scss'
import { Check, X } from 'lucide'
import { computed } from 'vue'
import { useList } from '../common/list'
import RIcon from '../icon/index.vue'
import { stepsInjection } from './utils'

defineOptions({
  name: 'RSteps',
})

const {
  active = 0,
  alignCenter = false,
  direction = 'horizontal',
  finishStatus = 'finish',
  processStatus = 'process',
  simple = false,
} = defineProps<{
  /** Index of the active step. */
  active?: number,
  /** Whether to center the steps. */
  alignCenter?: boolean,
  /**
   * Direction of the steps.
   * @default 'horizontal'
   */
  direction?: 'horizontal' | 'vertical',
  /**
   * Status of finished steps.
   * @default 'finish'
   */
  finishStatus?: 'wait' | 'process' | 'finish' | 'error' | 'success',
  /**
   * Status of the active step.
   * @default 'process'
   */
  processStatus?: 'wait' | 'process' | 'finish' | 'error' | 'success',
  /** Whether to use simple style. */
  simple?: boolean,
}>()

defineSlots<{
  /** Step items. */
  default?: (props: {}) => any,
}>()

const items = useList(stepsInjection)

const resolvedStatuses = computed(() => {
  return items.value.map((item, index) => {
    if (item.props.status) return item.props.status
    if (index < active) return finishStatus
    if (index === active) return processStatus
    return 'wait'
  })
})
</script>

<template>
  <ol
    :class="[
      'r-steps',
      `is-${direction}`,
      { 'is-align-center': alignCenter, 'is-simple': simple },
    ]"
  >
    <li
      v-for="(item, index) in items"
      :key="index"
      class="r-step"
      :class="[`is-${resolvedStatuses[index]}`, { 'is-active': index === active }]"
      :aria-current="index === active ? 'step' : undefined"
    >
      <div class="r-step__head">
        <div class="r-step__icon">
          <component :is="item.slots.icon" v-if="item.slots.icon"></component>
          <RIcon v-else-if="resolvedStatuses[index] === 'finish' || resolvedStatuses[index] === 'success'" :icon="Check" />
          <RIcon v-else-if="resolvedStatuses[index] === 'error'" :icon="X" />
          <template v-else>{{ index + 1 }}</template>
        </div>
        <div v-if="index < items.length - 1" class="r-step__line"></div>
      </div>
      <div class="r-step__main">
        <div v-if="item.props.title || item.slots.title" class="r-step__title">
          <component :is="item.slots.title" v-if="item.slots.title"></component>
          <template v-else>{{ item.props.title }}</template>
        </div>
        <div v-if="item.props.description || item.slots.description || item.slots.default" class="r-step__description">
          <component :is="item.slots.default" v-if="item.slots.default"></component>
          <component :is="item.slots.description" v-else-if="item.slots.description"></component>
          <template v-else>{{ item.props.description }}</template>
        </div>
      </div>
    </li>
  </ol>
</template>

<style lang="scss">
.r-steps {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
  &.is-vertical {
    flex-direction: column;
  }
  &.is-align-center {
    text-align: center;
  }
}
.r-step {
  display: flex;
  flex: 1;
  gap: 8px;
  &__head {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: 24px;
    block-size: 24px;
    border: 1px solid currentColor;
    border-radius: 50%;
    color: var(--r-common-comment-color);
  }
  &__line {
    flex: 1;
    inline-size: 1px;
    min-block-size: 16px;
    background: var(--r-common-comment-color);
  }
  &.is-horizontal &__head {
    flex-direction: row;
    align-items: center;
    flex: 1;
  }
  &.is-horizontal &__line {
    inline-size: auto;
    block-size: 1px;
    min-block-size: 1px;
  }
  &__main {
    padding-block-end: 16px;
  }
  &__title {
    font-weight: bold;
  }
  &__description {
    font-size: var(--r-common-small-font-size);
    opacity: 0.8;
  }
  &.is-finish &__icon,
  &.is-success &__icon {
    color: var(--r-common-success-color);
  }
  &.is-process &__icon {
    color: var(--r-common-primary-color);
  }
  &.is-error &__icon {
    color: var(--r-common-error-color);
  }
  &.is-process &__title {
    color: var(--r-common-primary-color);
  }
  &.is-simple &__icon,
  &__line {
    display: none;
  }
}
</style>
