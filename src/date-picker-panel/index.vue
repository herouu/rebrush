<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide'
import { computed, ref, watch } from 'vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import { formatDate, isSameDay, parseDate } from '../date-picker/utils'

defineOptions({
  name: 'RDatePickerPanel',
})

const {
  border = true,
  defaultTime,
  disabled = false,
  disabledDate,
  modelValue,
  showConfirm = false,
  showFooter = false,
  showWeekNumber = false,
  timeFormat = 'HH:mm:ss',
  type = 'date',
  valueFormat,
} = defineProps<{
  /** Whether the panel is bordered. */
  border?: boolean,
  /** Optional default time to use when selecting a date. */
  defaultTime?: Date | string,
  /** Whether the panel is disabled. */
  disabled?: boolean,
  /** Function determining whether a date is disabled. */
  disabledDate?: (date: Date) => boolean,
  /** Value of the date picker panel. */
  modelValue?: Date | string | number | null,
  /** Whether to show the confirm button. */
  showConfirm?: boolean,
  /** Whether to show the footer. */
  showFooter?: boolean,
  /** Whether to show the week number beside the week. */
  showWeekNumber?: boolean,
  /**
   * Format of the time input.
   * @default 'HH:mm:ss'
   */
  timeFormat?: string,
  /**
   * Type of the panel.
   * @default 'date'
   */
  type?: 'date' | 'datetime' | 'month' | 'quarter' | 'week' | 'year',
  /** Format of the emitted value. Emits a `Date` when omitted. */
  valueFormat?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'change', value: Date | string | number | null | undefined): void,
  /** Callback function triggered when the panel navigation is changed. */
  (event: 'panel-change', payload: { year: number, month: number }): void,
  /** Callback function triggered when the value is updated. */
  (event: 'update:modelValue', value: Date | string | number | null | undefined): void,
}>()

defineSlots<{
  /** Custom content of each date cell. */
  default?: (props: { date: Date }) => any,
  /** Custom content of the panel footer. */
  footer?: (props: {}) => any,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const initialDate = parseDate(modelValue)
const currentDate = computed(() => parseDate(internalValue.value))
const today = new Date()

const viewYear = ref(initialDate?.getFullYear() ?? today.getFullYear())
const viewMonth = ref(initialDate?.getMonth() ?? today.getMonth())
const mode = ref<'year' | 'month' | 'date' | 'quarter'>(
  type === 'year' ? 'year' : type === 'month' ? 'month' : type === 'quarter' ? 'quarter' : 'date',
)

watch(currentDate, date => {
  if (date) {
    viewYear.value = date.getFullYear()
    viewMonth.value = date.getMonth()
  }
})

watch(() => type, nextType => {
  mode.value = nextType === 'year'
    ? 'year'
    : nextType === 'month'
      ? 'month'
      : nextType === 'quarter'
        ? 'quarter'
        : 'date'
})

const monthLabels = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const shortMonthLabels = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

const weekLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const quarterLabels = ['Q1', 'Q2', 'Q3', 'Q4']

function pad(value: number) {
  return String(value).padStart(2, '0')
}

function panelTitle() {
  if (mode.value === 'year') {
    const start = Math.floor(viewYear.value / 10) * 10
    return `${start} - ${start + 9}`
  }
  if (mode.value === 'month') return String(viewYear.value)
  if (mode.value === 'quarter') return String(viewYear.value)
  return `${viewYear.value} ${monthLabels[viewMonth.value]}`
}

function notifyPanelChange() {
  emit('panel-change', { year: viewYear.value, month: viewMonth.value })
}

interface DayCell {
  date: Date,
  current: boolean,
  selected: boolean,
  today: boolean,
  disabled: boolean,
}

const days = computed<DayCell[]>(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1)
  const offset = first.getDay()
  const selected = currentDate.value
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(viewYear.value, viewMonth.value, 1 - offset + index)
    return {
      date,
      current: date.getMonth() === viewMonth.value,
      selected: isSameDay(date, selected),
      today: isSameDay(date, today),
      disabled: Boolean(disabledDate?.(date)),
    }
  })
})

const years = computed(() => {
  const start = Math.floor(viewYear.value / 10) * 10
  return Array.from({ length: 10 }, (_, index) => start + index)
})

function isoWeek(date: Date) {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNumber = target.getUTCDay() || 7
  target.setUTCDate(target.getUTCDate() + 4 - dayNumber)
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1))
  return Math.ceil((((target.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
}

const defaultTimeParts = computed(() => {
  const parsed = parseDate(defaultTime)
  return {
    hours: parsed?.getHours() ?? 0,
    minutes: parsed?.getMinutes() ?? 0,
    seconds: parsed?.getSeconds() ?? 0,
  }
})

const timeDisplay = computed(() => {
  const date = currentDate.value
  if (!date) {
    const { hours, minutes, seconds } = defaultTimeParts.value
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
  }
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
})

function commit(date: Date) {
  internalValue.value = valueFormat ? formatDate(date, valueFormat) : date
}

function selectDay(cell: DayCell) {
  if (disabled || cell.disabled) return
  const previous = currentDate.value
  const { hours, minutes, seconds } = defaultTimeParts.value
  const selected = new Date(
    cell.date.getFullYear(),
    cell.date.getMonth(),
    cell.date.getDate(),
    type === 'datetime' ? previous?.getHours() ?? hours : 0,
    type === 'datetime' ? previous?.getMinutes() ?? minutes : 0,
    type === 'datetime' ? previous?.getSeconds() ?? seconds : 0,
  )
  viewYear.value = selected.getFullYear()
  viewMonth.value = selected.getMonth()
  commit(selected)
}

function selectMonth(month: number) {
  if (disabled) return
  viewMonth.value = month
  if (type === 'month') {
    const previous = currentDate.value
    commit(new Date(
      viewYear.value,
      month,
      1,
      previous?.getHours() ?? 0,
      previous?.getMinutes() ?? 0,
      previous?.getSeconds() ?? 0,
    ))
  } else {
    mode.value = type === 'quarter' ? 'quarter' : 'date'
  }
}

function selectYear(year: number) {
  if (disabled) return
  viewYear.value = year
  if (type === 'year') {
    commit(new Date(year, 0, 1))
  } else {
    mode.value = type === 'month' || type === 'quarter' ? mode.value : 'month'
  }
}

function selectQuarter(quarter: number) {
  if (disabled) return
  const month = quarter * 3
  viewMonth.value = month
  commit(new Date(viewYear.value, month, 1))
}

function prevYear() {
  viewYear.value -= mode.value === 'year' ? 10 : 1
  notifyPanelChange()
}

function nextYear() {
  viewYear.value += mode.value === 'year' ? 10 : 1
  notifyPanelChange()
}

function prev() {
  if (mode.value === 'year') {
    viewYear.value -= 10
  } else if (mode.value === 'month') {
    viewYear.value -= 1
  } else if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value -= 1
  } else {
    viewMonth.value -= 1
  }
  notifyPanelChange()
}

function next() {
  if (mode.value === 'year') {
    viewYear.value += 10
  } else if (mode.value === 'month') {
    viewYear.value += 1
  } else if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value += 1
  } else {
    viewMonth.value += 1
  }
  notifyPanelChange()
}

function onTitleClick() {
  if (type === 'month' || type === 'quarter') {
    mode.value = 'month'
  } else if (type === 'year') {
    mode.value = 'year'
  } else if (mode.value === 'date') {
    mode.value = 'month'
  } else if (mode.value === 'month') {
    mode.value = 'year'
  } else {
    mode.value = 'date'
  }
}

function onTimeInput(event: Event) {
  if (disabled) return
  const raw = (event.target as HTMLInputElement).value
  if (!raw) return
  const [hours, minutes, seconds] = raw.split(':').map(Number)
  const base = currentDate.value ?? new Date(viewYear.value, viewMonth.value, 1)
  commit(new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate(),
    hours || 0,
    minutes || 0,
    seconds || 0,
  ))
}

function onConfirm() {
  if (!currentDate.value) {
    const { hours, minutes, seconds } = defaultTimeParts.value
    commit(new Date(viewYear.value, viewMonth.value, 1, hours, minutes, seconds))
  }
}

const isSelectedYear = (year: number) => currentDate.value?.getFullYear() === year
const isSelectedMonth = (month: number) => {
  return currentDate.value?.getFullYear() === viewYear.value && currentDate.value?.getMonth() === month
}
const isSelectedQuarter = (quarter: number) => {
  return currentDate.value?.getFullYear() === viewYear.value
    && Math.floor((currentDate.value?.getMonth() ?? -1) / 3) === quarter
}

defineExpose({
  currentDate,
})
</script>

<template>
  <div :class="['r-date-picker-panel', `is-${type}`, { 'is-borderless': !border, 'is-disabled': disabled }]">
    <div class="r-date-picker-panel__header">
      <button
        v-if="mode === 'date' || mode === 'month' || mode === 'quarter'"
        type="button"
        class="r-date-picker-panel__nav"
        aria-label="Previous year"
        :disabled="disabled"
        @click="prevYear"
      >
        <RIcon :icon="ChevronsLeft" />
      </button>
      <button
        v-if="mode === 'date' || mode === 'quarter'"
        type="button"
        class="r-date-picker-panel__nav"
        aria-label="Previous month"
        :disabled="disabled"
        @click="prev"
      >
        <RIcon :icon="ChevronLeft" />
      </button>
      <button
        type="button"
        class="r-date-picker-panel__title"
        :disabled="disabled"
        @click="onTitleClick"
      >
        {{ panelTitle() }}
      </button>
      <button
        v-if="mode === 'date' || mode === 'quarter'"
        type="button"
        class="r-date-picker-panel__nav"
        aria-label="Next month"
        :disabled="disabled"
        @click="next"
      >
        <RIcon :icon="ChevronRight" />
      </button>
      <button
        v-if="mode === 'date' || mode === 'month' || mode === 'quarter'"
        type="button"
        class="r-date-picker-panel__nav"
        aria-label="Next year"
        :disabled="disabled"
        @click="nextYear"
      >
        <RIcon :icon="ChevronsRight" />
      </button>
      <template v-if="mode === 'year'">
        <button
          type="button"
          class="r-date-picker-panel__nav"
          aria-label="Previous decade"
          :disabled="disabled"
          @click="prev"
        >
          <RIcon :icon="ChevronLeft" />
        </button>
        <button
          type="button"
          class="r-date-picker-panel__nav"
          aria-label="Next decade"
          :disabled="disabled"
          @click="next"
        >
          <RIcon :icon="ChevronRight" />
        </button>
      </template>
    </div>

    <div v-if="mode === 'year'" class="r-date-picker-panel__years">
      <button
        v-for="year in years"
        :key="year"
        type="button"
        :class="['r-date-picker-panel__cell', { 'is-selected': isSelectedYear(year), 'is-today': year === today.getFullYear() }]"
        :disabled="disabled"
        @click="selectYear(year)"
      >
        {{ year }}
      </button>
    </div>

    <div v-else-if="mode === 'month'" class="r-date-picker-panel__months">
      <button
        v-for="(label, index) in shortMonthLabels"
        :key="label"
        type="button"
        :class="['r-date-picker-panel__cell', { 'is-selected': isSelectedMonth(index), 'is-today': index === today.getMonth() && viewYear === today.getFullYear() }]"
        :disabled="disabled"
        @click="selectMonth(index)"
      >
        {{ label }}
      </button>
    </div>

    <div v-else-if="mode === 'quarter'" class="r-date-picker-panel__quarters">
      <button
        v-for="(label, index) in quarterLabels"
        :key="label"
        type="button"
        :class="['r-date-picker-panel__cell', { 'is-selected': isSelectedQuarter(index), 'is-today': index === Math.floor(today.getMonth() / 3) && viewYear === today.getFullYear() }]"
        :disabled="disabled"
        @click="selectQuarter(index)"
      >
        {{ label }}
      </button>
    </div>

    <template v-else>
      <div class="r-date-picker-panel__table">
        <div v-if="showWeekNumber || type === 'week'" class="r-date-picker-panel__week-number">Wk</div>
        <div v-for="label in weekLabels" :key="label" class="r-date-picker-panel__weekday">{{ label }}</div>
        <template v-for="(cell, index) in days" :key="cell.date.getTime()">
          <div
            v-if="(showWeekNumber || type === 'week') && index % 7 === 0"
            class="r-date-picker-panel__week-number"
          >
            {{ isoWeek(cell.date) }}
          </div>
          <button
            type="button"
            :class="[
              'r-date-picker-panel__cell',
              'r-date-picker-panel__day',
              {
                'is-other': !cell.current,
                'is-selected': cell.selected,
                'is-today': cell.today,
                'is-disabled': cell.disabled,
              },
            ]"
            :disabled="disabled || cell.disabled"
            @click="selectDay(cell)"
          >
            <slot :date="cell.date">{{ cell.date.getDate() }}</slot>
          </button>
        </template>
      </div>

      <label v-if="type === 'datetime'" class="r-date-picker-panel__time">
        <span>Time</span>
        <input
          type="time"
          step="1"
          :value="timeDisplay"
          :disabled="disabled"
          :aria-label="`Time (${timeFormat})`"
          @input="onTimeInput"
        >
      </label>
    </template>

    <div v-if="showFooter || showConfirm || $slots.footer" class="r-date-picker-panel__footer">
      <slot name="footer">
        <button
          v-if="showConfirm"
          type="button"
          class="r-date-picker-panel__confirm"
          :disabled="disabled"
          @click="onConfirm"
        >
          OK
        </button>
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-date-picker-panel {
  display: inline-block;
  box-sizing: border-box;
  inline-size: 280px;
  padding: 12px;
  border: var(--r-common-stroke-width) solid var(--r-common-color);
  color: var(--r-common-color);
  background: var(--r-common-background-color);
  user-select: none;
  &.is-borderless {
    border-color: transparent;
  }
  &.is-disabled {
    opacity: 0.6;
    pointer-events: none;
  }
  &__header {
    display: flex;
    gap: 2px;
    justify-content: space-between;
    align-items: center;
    margin-block-end: 8px;
  }
  &__nav {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    padding: 2px;
    color: inherit;
    cursor: pointer;
    &:disabled {
      cursor: not-allowed;
    }
  }
  &__title {
    @include reset.button;
    flex: 1;
    color: inherit;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }
  &__table {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px 0;
    text-align: center;
  }
  &__weekday,
  &__week-number {
    padding-block: 2px;
    color: var(--r-common-comment-color);
    font-size: var(--r-common-small-font-size);
  }
  &__table:has(&__week-number) {
    grid-template-columns: 24px repeat(7, 1fr);
  }
  &__years,
  &__months,
  &__quarters {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    text-align: center;
  }
  &__quarters {
    grid-template-columns: repeat(2, 1fr);
  }
  &__cell {
    @include reset.button;
    padding: 2px;
    color: inherit;
    font: inherit;
    cursor: pointer;
    &:hover:not(:disabled) {
      text-decoration: underline;
    }
    &.is-other {
      opacity: 0.4;
    }
    &.is-today {
      font-weight: bold;
    }
    &.is-selected {
      color: var(--r-common-primary-color);
      text-decoration: underline;
    }
    &.is-disabled,
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
  &__day {
    aspect-ratio: 1;
  }
  &__time {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    margin-block-start: 8px;
  }
  &__footer {
    display: flex;
    justify-content: flex-end;
    margin-block-start: 8px;
  }
  &__confirm {
    @include reset.button;
    padding: 2px 10px;
    border: 1px solid var(--r-common-color);
    color: inherit;
    cursor: pointer;
  }
}
</style>
