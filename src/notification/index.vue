<script lang="ts" setup>
import '../common/style.scss'
import { X } from 'lucide'
import { watchEffect } from 'vue'
import RIcon from '../icon/index.vue'
import { useLocal } from '../common/utils'

defineOptions({
  name: 'RNotification',
})

const {
  closable = true,
  duration = 3000,
  open = true,
  position = 'top-right',
  title,
  type = 'info',
} = defineProps<{
  /** Whether to display the close button. */
  closable?: boolean,
  /**
   * Duration before automatically closing. Set to 0 to disable auto close.
   * @default 3000
   */
  duration?: number,
  /**
   * Whether to display the notification.
   * @default true
   */
  open?: boolean,
  /**
   * Position of the notification.
   * @default 'top-right'
   */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left',
  /** Title of the notification. */
  title?: string,
  /**
   * Type of the notification.
   * @default 'info'
   */
  type?: 'info' | 'success' | 'warning' | 'error',
}>()

const emit = defineEmits<{
  /** Callback function triggered when visibility of the notification is changed. */
  (event: 'update:open', value: typeof open): void,
  /** Callback function triggered when the notification is closed. */
  (event: 'close'): void,
}>()

defineSlots<{
  /** Message content of the notification. */
  default?: (props: {}) => any,
  /** Title of the notification. */
  title?: (props: {}) => any,
}>()

const internalOpen = useLocal({
  get: () => open,
  set: value => {
    emit('update:open', value)
    if (!value) emit('close')
  },
})

function close() {
  internalOpen.value = false
}

watchEffect(onInvalidate => {
  if (internalOpen.value && duration > 0) {
    const timeout = setTimeout(() => {
      internalOpen.value = false
    }, duration)
    onInvalidate(() => {
      clearTimeout(timeout)
    })
  }
})
</script>

<template>
  <Transition name="r-notification-fade">
    <div
      v-if="internalOpen"
      :class="['r-notification', `is-${type}`, `is-${position}`]"
      role="alert"
    >
      <div v-if="title || $slots.title" class="r-notification__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <button
        v-if="closable"
        type="button"
        class="r-notification__close"
        aria-label="Close"
        @click="close"
      >
        <RIcon :icon="X" />
      </button>
      <div class="r-notification__content">
        <slot></slot>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss">
@use '../common/_reset';

.r-notification {
  position: relative;
  box-sizing: border-box;
  inline-size: min(330px, 90vw);
  padding: 12px 32px 12px 16px;
  border: 1px solid var(--r-common-color);
  border-inline-start-width: 4px;
  background: var(--r-common-background-color);
  color: var(--r-common-color);
  pointer-events: auto;
  &.is-info {
    border-inline-start-color: var(--r-common-info-color);
  }
  &.is-success {
    border-inline-start-color: var(--r-common-success-color);
  }
  &.is-warning {
    border-inline-start-color: var(--r-common-warning-color);
  }
  &.is-error {
    border-inline-start-color: var(--r-common-error-color);
  }
  &__title {
    font-weight: bold;
    margin-block-end: 4px;
  }
  &__content {
    font-size: var(--r-common-small-font-size);
    opacity: 0.9;
    word-break: break-word;
  }
  &__close {
    @include reset.button;
    position: absolute;
    inset-block-start: 10px;
    inset-inline-end: 10px;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
}

.r-notification-fade-enter-active,
.r-notification-fade-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}
.r-notification-fade-enter-from,
.r-notification-fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
