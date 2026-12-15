<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, inject } from 'vue'
import { rowGutterInjection } from '../row/utils'

defineOptions({
  name: 'RCol',
})

const {
  lg,
  md,
  offset = 0,
  sm,
  span = 24,
  tag = 'div',
  xl,
  xs,
} = defineProps<{
  /** Column span on large screens. */
  lg?: number,
  /** Column span on medium screens. */
  md?: number,
  /**
   * Number of columns to offset.
   * @default 0
   */
  offset?: number,
  /** Column span on small screens. */
  sm?: number,
  /**
   * Number of columns occupied out of 24.
   * @default 24
   */
  span?: number,
  /**
   * HTML tag for rendering the column.
   * @default 'div'
   */
  tag?: string,
  /** Column span on extra large screens. */
  xl?: number,
  /** Column span on extra small screens. */
  xs?: number,
}>()

defineSlots<{
  /** Content of the column. */
  default?: (props: {}) => any,
}>()

const gutter = inject(rowGutterInjection, null)

const style = computed<CSSProperties>(() => {
  const value = gutter?.value ?? 0
  const horizontal = Array.isArray(value) ? value[0] : value
  return {
    paddingInline: `calc(${horizontal}px / 2)`,
  }
})

const classes = computed(() => [
  `r-col-${span}`,
  offset ? `r-col-offset-${offset}` : '',
  xs !== undefined ? `r-col-xs-${xs}` : '',
  sm !== undefined ? `r-col-sm-${sm}` : '',
  md !== undefined ? `r-col-md-${md}` : '',
  lg !== undefined ? `r-col-lg-${lg}` : '',
  xl !== undefined ? `r-col-xl-${xl}` : '',
])
</script>

<template>
  <component :is="tag" :class="['r-col', classes]" :style="style">
    <slot></slot>
  </component>
</template>

<style lang="scss">
@use 'sass:math';

.r-col {
  box-sizing: border-box;
  min-width: 0;
}
@for $i from 0 through 24 {
  .r-col-#{$i} {
    @if $i == 0 {
      display: none;
    } @else {
      flex: 0 0 math.percentage(math.div($i, 24));
      max-width: math.percentage(math.div($i, 24));
    }
  }
  .r-col-offset-#{$i} {
    margin-inline-start: math.percentage(math.div($i, 24));
  }
}
@each $name, $width in (xs: 0px, sm: 768px, md: 992px, lg: 1200px, xl: 1920px) {
  @media (min-width: $width) {
    @for $i from 1 through 24 {
      .r-col-#{$name}-#{$i} {
        flex: 0 0 math.percentage(math.div($i, 24));
        max-width: math.percentage(math.div($i, 24));
      }
    }
  }
}
</style>
