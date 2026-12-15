<script lang="ts" setup>
import '../common/style.scss'

defineOptions({
  name: 'RTimelineItem',
})

const {
  color,
  hollow = false,
  placement = 'bottom',
  size = 'normal',
  timestamp,
  type,
} = defineProps<{
  /** Custom color of the timeline node. */
  color?: string,
  /** Whether the timeline node is hollow. */
  hollow?: boolean,
  /**
   * Position of the timestamp.
   * @default 'bottom'
   */
  placement?: 'top' | 'bottom',
  /**
   * Size of the timeline node.
   * @default 'normal'
   */
  size?: 'normal' | 'large',
  /** Timestamp content. */
  timestamp?: string,
  /** Type of the timeline node. */
  type?: 'primary' | 'info' | 'success' | 'warning' | 'error',
}>()

defineSlots<{
  /** Content of the timeline item. */
  default?: (props: {}) => any,
  /** Custom node content. */
  dot?: (props: {}) => any,
  /** Timestamp content. */
  timestamp?: (props: {}) => any,
}>()
</script>

<template>
  <li class="r-timeline-item">
    <div class="r-timeline-item__tail"></div>
    <div
      :class="['r-timeline-item__node', type, { 'is-hollow': hollow, 'is-large': size === 'large' }]"
      :style="color ? { borderColor: color, backgroundColor: hollow ? 'transparent' : color } : undefined"
    >
      <slot name="dot"></slot>
    </div>
    <div :class="['r-timeline-item__wrapper', `is-${placement}`]">
      <div v-if="timestamp || $slots.timestamp" class="r-timeline-item__timestamp">
        <slot name="timestamp">{{ timestamp }}</slot>
      </div>
      <div class="r-timeline-item__content">
        <slot></slot>
      </div>
    </div>
  </li>
</template>

<style lang="scss">
.r-timeline-item {
  position: relative;
  padding-block-end: 16px;
  padding-inline-start: 20px;
  &__tail {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 4px;
    border-inline-start: 1px solid var(--r-common-color);
  }
  &:last-child &__tail {
    display: none;
  }
  &__node {
    position: absolute;
    inset-block-start: 4px;
    inset-inline-start: 0;
    box-sizing: border-box;
    inline-size: 9px;
    block-size: 9px;
    border: 1px solid var(--r-common-color);
    border-radius: 50%;
    background: var(--r-common-color);
    &.is-hollow {
      background: var(--r-common-background-color);
    }
    &.is-large {
      inline-size: 13px;
      block-size: 13px;
      inset-inline-start: -2px;
    }
    &.primary {
      border-color: var(--r-common-primary-color);
      background-color: var(--r-common-primary-color);
    }
    &.info {
      border-color: var(--r-common-info-color);
      background-color: var(--r-common-info-color);
    }
    &.success {
      border-color: var(--r-common-success-color);
      background-color: var(--r-common-success-color);
    }
    &.warning {
      border-color: var(--r-common-warning-color);
      background-color: var(--r-common-warning-color);
    }
    &.error {
      border-color: var(--r-common-error-color);
      background-color: var(--r-common-error-color);
    }
  }
  &__wrapper.is-top {
    display: flex;
    flex-direction: column-reverse;
  }
  &__timestamp {
    font-size: var(--r-common-small-font-size);
    opacity: 0.7;
  }
}
</style>
