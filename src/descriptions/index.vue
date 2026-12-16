<script lang="ts" setup>
import '../common/style.scss'
import type { SizeProps } from '../common/utils'

defineOptions({
  name: 'RDescriptions',
})

const {
  border = false,
  column = 3,
  direction = 'horizontal',
  extra,
  size,
  title,
} = defineProps<{
  /** Whether to display borders. */
  border?: boolean,
  /**
   * Number of columns in each row.
   * @default 3
   */
  column?: number,
  /**
   * Direction of the label and content.
   * @default 'horizontal'
   */
  direction?: 'horizontal' | 'vertical',
  /** Extra content. */
  extra?: string,
  /** Title of the descriptions. */
  title?: string,
} & SizeProps>()

defineSlots<{
  /** Description items. */
  default?: (props: {}) => any,
  /** Extra content on the right of the header. */
  extra?: (props: {}) => any,
  /** Title of the descriptions. */
  title?: (props: {}) => any,
}>()
</script>

<template>
  <div :class="['r-descriptions', size, { 'is-bordered': border, 'is-vertical': direction === 'vertical' }]">
    <div v-if="title || extra || $slots.title || $slots.extra" class="r-descriptions__header">
      <div class="r-descriptions__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="r-descriptions__extra">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </div>
    <div
      class="r-descriptions__body"
      :style="{ '--r-descriptions-column': column }"
    >
      <slot></slot>
    </div>
  </div>
</template>

<style lang="scss">
.r-descriptions {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-block-end: 8px;
  }
  &__title {
    font-weight: bold;
  }
  &__body {
    display: grid;
    grid-template-columns: repeat(var(--r-descriptions-column, 3), minmax(0, 1fr));
  }
  &.is-vertical {
    .r-descriptions-item {
      flex-direction: column;
    }
    .r-descriptions-item__label {
      inline-size: auto;
    }
  }
  &.is-bordered {
    .r-descriptions__body {
      border-block-start: 1px solid var(--r-common-color);
      border-inline-start: 1px solid var(--r-common-color);
    }
    .r-descriptions-item {
      border-inline-end: 1px solid var(--r-common-color);
      border-block-end: 1px solid var(--r-common-color);
    }
    .r-descriptions-item__label {
      border-inline-end: 1px solid var(--r-common-color);
    }
    &.is-vertical .r-descriptions-item__label {
      border-inline-end: none;
      border-block-end: 1px solid var(--r-common-color);
    }
  }
}
</style>
