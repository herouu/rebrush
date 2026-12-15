<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, provide, toRef } from 'vue'
import { rowGutterInjection } from './utils'

defineOptions({
  name: 'RRow',
})

const {
  align = 'top',
  gutter = 0,
  justify = 'start',
  tag = 'div',
  wrap = true,
} = defineProps<{
  /**
   * Vertical alignment of columns.
   * @default 'top'
   */
  align?: 'top' | 'middle' | 'bottom',
  /**
   * Grid spacing. Pass a number for horizontal spacing, or a tuple for horizontal and vertical spacing.
   * @default 0
   */
  gutter?: number | [number, number],
  /**
   * Horizontal arrangement of columns.
   * @default 'start'
   */
  justify?: 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly',
  /**
   * HTML tag for rendering the row.
   * @default 'div'
   */
  tag?: string,
  /**
   * Whether to wrap columns when they overflow.
   * @default true
   */
  wrap?: boolean,
}>()

defineSlots<{
  /** Content of the row. */
  default?: (props: {}) => any,
}>()

provide(rowGutterInjection, toRef(() => gutter))

const style = computed<CSSProperties>(() => {
  const [horizontal, vertical] = Array.isArray(gutter) ? gutter : [gutter, 0]
  return {
    '--r-row-gutter-inline': `${horizontal}px`,
    'row-gap': vertical ? `${vertical}px` : undefined,
    'justify-content': ['start', 'end'].includes(justify) ? `flex-${justify}` : justify,
    'align-items': align === 'top' ? 'flex-start' : align === 'middle' ? 'center' : 'flex-end',
    'flex-wrap': wrap ? 'wrap' : 'nowrap',
  }
})
</script>

<template>
  <component :is="tag" class="r-row" :style="style">
    <slot></slot>
  </component>
</template>

<style lang="scss">
.r-row {
  display: flex;
  margin-inline: calc(var(--r-row-gutter-inline, 0px) / -2);
}
</style>
