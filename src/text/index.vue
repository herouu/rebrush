<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed } from 'vue'
import type { ColorProps, SizeProps } from '../common/utils'

defineOptions({
  name: 'RText',
})

const {
  block = false,
  tag = 'span',
  color,
  lineClamp,
  size,
  truncated = false,
  type,
} = defineProps<{
  /** Whether the text is displayed as block */
  block?: boolean,
  /**
   * HTML tag for rendering the text
   * @default 'span'
   */
  tag?: string,
  /**
   * Maximum number of lines to display before truncating the text.
   * When set, the text is clamped and the overflowing content is hidden.
   */
  lineClamp?: number | string,
  /** Whether to truncate the text with an ellipsis when it overflows a single line. */
  truncated?: boolean,
  /**
   * Semantic type of the text. Alias of `color`, matching Element Plus text types.
   * `danger` is the same as `error`.
   */
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' | 'error' | (string & {}),
} & ColorProps & SizeProps>()

defineSlots<{
  /** Content of the text. */
  default?: (props: {}) => any,
}>()

const textColor = computed(() => {
  if (color) return color
  if (type === 'danger') return 'error'
  if (type === 'default') return undefined
  return type
})

const textSize = computed(() => {
  if (size) return size
  return undefined
})

const clamp = computed(() => {
  if (lineClamp === undefined || lineClamp === null || lineClamp === '') return undefined
  return Number.isFinite(Number(lineClamp)) ? Number(lineClamp) : lineClamp
})

const clampStyle = computed<CSSProperties | undefined>(() => {
  if (clamp.value === undefined) return undefined
  return {
    '--R-text-line-clamp': clamp.value,
    display: '-webkit-box',
    '-webkit-box-orient': 'vertical',
    '-webkit-line-clamp': String(clamp.value),
    overflow: 'hidden',
  } as CSSProperties
})
</script>

<template>
  <component
    :is="tag"
    :class="[
      'r-text',
      textColor,
      textSize,
      {
        'is-block': block,
        'is-truncated': truncated,
        'is-line-clamped': clamp !== undefined,
      },
    ]"
    :style="clampStyle"
  >
    <slot></slot>
  </component>
</template>

<style lang="scss">
@use '../common/_partials';

@property --R-text-color {
  syntax: '<color>';
  inherits: true;
  initial-value: currentColor;
}

.r-text {
  // Color of text.
  --R-text-color: var(--r-text-color, var(--r-element-color));
  color: var(--R-text-color);
  @include partials.colored-element();
  @include partials.sized-element();
  &.danger {
    --r-element-color: var(--r-common-error-color);
  }
  &.extra-small {
    --r-element-font-size: calc(var(--r-common-font-size) * 0.75);
  }
  &.base {
    --r-element-font-size: var(--r-common-font-size);
  }
  &.extra-large {
    --r-element-font-size: calc(var(--r-common-font-size) * 1.75);
    font-weight: bold;
  }
  &.is-block {
    display: block;
  }
  &.is-truncated {
    display: block;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  &.is-line-clamped {
    overflow-wrap: anywhere;
  }
}
</style>
