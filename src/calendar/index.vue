<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft, ChevronRight } from 'lucide'
import { computed, ref } from 'vue'
import RButton from '../button/index.vue'
import { useLocal } from '../common/utils'
import { formatDate, isSameDay } from '../date-picker/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RCalendar',
})

const {
  modelValue,
} = defineProps<{
  /** Selected date. */
  modelValue?: Date,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the selected date is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
}>()

defineSlots<{
  /** Custom content of each date cell. */
  'date-cell'?: (props: { data: CalendarCell }) => any,
}>()

interface CalendarCell {
  date: Date,
  day: string,
  type: 'prev-month' | 'current-month' | 'next-month',
  isSelected: boolean,
}

const internalValue = useLocal({
  get: () => modelValue ?? new Date(),
  set: value => {
    emit('update:modelValue', value)
  },
})

const viewYear = ref(internalValue.value.getFullYear())
const viewMonth = ref(internalValue.value.getMonth())

const weekLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const cells = computed<CalendarCell[]>(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1)
  const offset = first.getDay()
  const selected = internalValue.value
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(viewYear.value, viewMonth.value, 1 - offset + index)
    const monthType = date.getMonth() < viewMonth.value || date.getFullYear() < viewYear.value
      ? 'prev-month'
      : date.getMonth() > viewMonth.value || date.getFullYear() > viewYear.value
        ? 'next-month'
        : 'current-month'
    return {
      date,
      day: formatDate(date, 'YYYY-MM-DD'),
      type: monthType,
      isSelected: isSameDay(date, selected),
    }
  })
})

const title = computed(() => `${viewYear.value} / ${String(viewMonth.value + 1).padStart(2, '0')}`)

function prev() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value -= 1
  } else {
    viewMonth.value -= 1
  }
}

function next() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value += 1
  } else {
    viewMonth.value += 1
  }
}

function today() {
  const now = new Date()
  viewYear.value = now.getFullYear()
  viewMonth.value = now.getMonth()
  internalValue.value = now
}

function select(cell: CalendarCell) {
  internalValue.value = cell.date
  viewYear.value = cell.date.getFullYear()
  viewMonth.value = cell.date.getMonth()
}
</script>

<template>
  <div class="r-calendar">
    <header class="r-calendar__header">
      <RButton size="small" @click="today">Today</RButton>
      <div class="r-calendar__nav">
        <button type="button" class="r-calendar__arrow" aria-label="Previous month" @click="prev">
          <RIcon :icon="ChevronLeft" />
        </button>
        <span class="r-calendar__title">{{ title }}</span>
        <button type="button" class="r-calendar__arrow" aria-label="Next month" @click="next">
          <RIcon :icon="ChevronRight" />
        </button>
      </div>
    </header>
    <div class="r-calendar__weeks">
      <span v-for="label in weekLabels" :key="label">{{ label }}</span>
    </div>
    <div class="r-calendar__body">
      <button
        v-for="cell in cells"
        :key="cell.day"
        type="button"
        class="r-calendar__cell"
        :class="{ 'is-other': cell.type !== 'current-month', 'is-selected': cell.isSelected }"
        @click="select(cell)"
      >
        <slot name="date-cell" :data="cell">
          <span class="r-calendar__day">{{ cell.date.getDate() }}</span>
        </slot>
      </button>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-calendar {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-block-end: 8px;
  }
  &__nav {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  &__arrow {
    @include reset.button;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &__weeks,
  &__body {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
  &__weeks {
    text-align: center;
    opacity: 0.7;
    font-size: var(--r-common-small-font-size);
  }
  &__cell {
    @include reset.button;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    min-block-size: 72px;
    padding: 4px;
    border: 1px solid color-mix(in srgb, var(--r-common-color) 25%, transparent);
    cursor: pointer;
    color: inherit;
    text-align: start;
    &.is-other {
      opacity: 0.45;
    }
    &.is-selected {
      border-color: var(--r-common-primary-color);
      color: var(--r-common-primary-color);
    }
  }
}
</style>
