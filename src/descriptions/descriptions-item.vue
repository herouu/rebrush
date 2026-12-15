<script lang="ts" setup>
import '../common/style.scss'

defineOptions({
  name: 'RDescriptionsItem',
})

const {
  contentClassName,
  label,
  labelClassName,
  span = 1,
} = defineProps<{
  /** Class name of the content cell. */
  contentClassName?: string,
  /** Label of the item. */
  label?: string,
  /** Class name of the label cell. */
  labelClassName?: string,
  /**
   * Number of columns occupied by the item.
   * @default 1
   */
  span?: number,
}>()

defineSlots<{
  /** Content of the item. */
  default?: (props: {}) => any,
  /** Custom label of the item. */
  label?: (props: {}) => any,
}>()
</script>

<template>
  <div class="r-descriptions-item" :style="{ gridColumn: `span ${span}` }">
    <div :class="['r-descriptions-item__label', labelClassName]">
      <slot name="label">{{ label }}</slot>
    </div>
    <div :class="['r-descriptions-item__content', contentClassName]">
      <slot></slot>
    </div>
  </div>
</template>

<style lang="scss">
.r-descriptions-item {
  display: flex;
  min-width: 0;
  &__label {
    flex: none;
    inline-size: 110px;
    padding: 4px 8px;
    font-weight: bold;
    opacity: 0.8;
  }
  &__content {
    flex: 1;
    min-width: 0;
    padding: 4px 8px;
    word-break: break-word;
  }
}
</style>
