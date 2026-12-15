<script lang="ts" setup>
import '../common/style.scss'
import { Check, X } from 'lucide'
import { ref } from 'vue'
import RButton from '../button/index.vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { IconNode } from '../icon/utils'
import RPopover from '../popover/index.vue'

defineOptions({
  name: 'RPopconfirm',
})

const {
  cancelButtonText = 'Cancel',
  confirmButtonText = 'OK',
  icon = Check,
  iconColor,
  open = false,
  title,
  width = 150,
} = defineProps<{
  /** Text of the cancel button. */
  cancelButtonText?: string,
  /** Text of the confirm button. */
  confirmButtonText?: string,
  /** Custom icon of the popconfirm. */
  icon?: IconNode,
  /** Color of the icon. */
  iconColor?: string,
  /** Whether to display the popconfirm. */
  open?: boolean,
  /** Title of the popconfirm. */
  title?: string,
  /** Width of the popconfirm. */
  width?: number | string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when visibility is changed. */
  (event: 'update:open', value: typeof open): void,
  /** Callback function triggered when the confirm button is clicked. */
  (event: 'confirm', value: MouseEvent): void,
  /** Callback function triggered when the cancel button is clicked. */
  (event: 'cancel', value: MouseEvent): void,
}>()

defineSlots<{
  /** Content of the popconfirm. */
  default?: (props: {}) => any,
  /** Trigger of the popconfirm. */
  reference?: (props: {}) => any,
}>()

const internalOpen = useLocal({
  get: () => open,
  set: value => {
    emit('update:open', value)
  },
})

const loading = ref(false)

function confirm(event: MouseEvent) {
  emit('confirm', event)
  internalOpen.value = false
}

function cancel(event: MouseEvent) {
  emit('cancel', event)
  internalOpen.value = false
}
</script>

<template>
  <RPopover
    v-model:open="internalOpen"
    trigger="click"
    side="top"
    align="start"
  >
    <template #anchor>
      <slot name="reference"></slot>
    </template>
    <div class="r-popconfirm" :style="{ width: typeof width === 'number' ? `${width}px` : width }">
      <div class="r-popconfirm__main">
        <RIcon v-if="icon" :icon="icon" class="r-popconfirm__icon" :style="iconColor ? { color: iconColor } : undefined" />
        <span class="r-popconfirm__title">
          <slot>{{ title }}</slot>
        </span>
      </div>
      <div class="r-popconfirm__action">
        <RButton size="small" :disabled="loading" @click="cancel">
          <RIcon :icon="X" />
          {{ cancelButtonText }}
        </RButton>
        <RButton size="small" color="primary" :disabled="loading" @click="confirm">
          <RIcon :icon="Check" />
          {{ confirmButtonText }}
        </RButton>
      </div>
    </div>
  </RPopover>
</template>

<style lang="scss">
.r-popconfirm {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 0;
  &__main {
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }
  &__icon {
    flex: none;
    color: var(--r-common-warning-color);
  }
  &__action {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}
</style>
