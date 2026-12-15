<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed } from 'vue'

defineOptions({
  name: 'RStatistic',
})

const {
  decimalSeparator = '.',
  formatter,
  precision,
  prefix,
  suffix,
  thousandSeparator = false,
  title,
  value = 0,
  valueStyle,
} = defineProps<{
  /**
   * Decimal separator.
   * @default '.'
   */
  decimalSeparator?: string,
  /** Custom value formatter. */
  formatter?: (value: number | string) => string,
  /** Precision of decimal places. */
  precision?: number,
  /** Prefix of the value. */
  prefix?: string,
  /** Suffix of the value. */
  suffix?: string,
  /**
   * Whether to display thousand separators. Pass a string to customize it.
   * @default false
   */
  thousandSeparator?: boolean | string,
  /** Title of the statistic. */
  title?: string,
  /**
   * Value of the statistic.
   * @default 0
   */
  value?: number | string,
  /** Custom style of the value. */
  valueStyle?: CSSProperties,
}>()

defineSlots<{
  /** Prefix content of the value. */
  prefix?: (props: {}) => any,
  /** Suffix content of the value. */
  suffix?: (props: {}) => any,
  /** Title content of the statistic. */
  title?: (props: {}) => any,
}>()

const displayValue = computed(() => {
  if (formatter) return formatter(value)
  const numeric = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(numeric)) return String(value)
  const text = typeof precision === 'number' ? numeric.toFixed(precision) : String(numeric)
  const [integer, decimal] = text.split('.')
  const separator = typeof thousandSeparator === 'string' ? thousandSeparator : ','
  const formattedInteger = thousandSeparator
    ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : integer
  return decimal !== undefined ? `${formattedInteger}${decimalSeparator}${decimal}` : formattedInteger
})
</script>

<template>
  <div class="r-statistic">
    <div v-if="title || $slots.title" class="r-statistic__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="r-statistic__value" :style="valueStyle">
      <span v-if="prefix || $slots.prefix" class="r-statistic__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span class="r-statistic__number">{{ displayValue }}</span>
      <span v-if="suffix || $slots.suffix" class="r-statistic__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
  </div>
</template>

<style lang="scss">
.r-statistic {
  &__title {
    font-size: var(--r-common-small-font-size);
    opacity: 0.8;
  }
  &__value {
    display: flex;
    align-items: baseline;
    gap: 4px;
  }
  &__number {
    font-size: var(--r-common-large-font-size);
    font-weight: bold;
  }
}
</style>
