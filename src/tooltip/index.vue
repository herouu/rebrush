<script lang="ts" setup>
import '../common/style.scss'
import RPopover from '../popover/index.vue'

defineOptions({ name: 'RTooltip' })

const {
  content,
  placement = 'top',
  trigger = 'hover',
} = defineProps<{
  /** Tooltip text content. */
  content?: string,
  /** Placement side. */
  placement?: 'top' | 'bottom' | 'left' | 'right',
  /** Trigger mode. */
  trigger?: 'hover' | 'click' | 'manual',
}>()

defineSlots<{
  default?: (props: {}) => any,
  content?: (props: {}) => any,
}>()
</script>

<template>
  <RPopover :side="placement" :trigger="trigger" align="center">
    <template #anchor>
      <span class="r-tooltip__trigger"><slot></slot></span>
    </template>
    <div class="r-tooltip__content">
      <slot name="content">{{ content }}</slot>
    </div>
  </RPopover>
</template>

<style lang="scss">
.r-tooltip__trigger { display: inline-flex; }
.r-tooltip__content { padding: 2px 4px; font-size: var(--r-common-small-font-size); }
</style>
