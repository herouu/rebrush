<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide'
import { computed, ref, watch } from 'vue'
import RBox from '../box/index.vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import { formatDate, isSameDay, parseDate } from './utils'

defineOptions({
  name: 'RDatePicker',
})

const {
  clearable = true,
  disabled = false,
  format,
  modelValue,
  placeholder,
  type = 'date',
  valueFormat,
} = defineProps<{
  /** Whether the date picker can be cleared. */
  clearable?: boolean,
  /** Whether to disable the date picker. */
  disabled?: boolean,
  /** Display format of the date. */
  format?: string,
  /** Value of the date picker. */
  modelValue?: Date | string | null,
  /** Placeholder of the date picker. */
  placeholder?: string,
  /**
   * Type of the date picker.
   * @default 'date'
   */
  type?: 'date' | 'month' | 'datetime',
  /** Format of the emitted value. Emits a `Date` when omitted. */
  valueFormat?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the value is changed. */
  (event: 'change', value: typeof modelValue): void,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const currentDate = computed(() => parseDate(internalValue.value))
const displayFormat = computed(() => {
  if (format) return format
  if (type === 'datetime') return 'YYYY-MM-DD HH:mm:ss'
  if (type === 'month') return 'YYYY-MM'
  return 'YYYY-MM-DD'
})

const inputDisplay = computed(() => {
  if (currentDate.value) return formatDate(currentDate.value, displayFormat.value)
  if (typeof internalValue.value === 'string') return internalValue.value
  return ''
})

const open = ref(false)
const now = new Date()
const viewYear = ref(now.getFullYear())
const viewMonth = ref(now.getMonth())

watch(currentDate, date => {
  if (date) {
    viewYear.value = date.getFullYear()
    viewMonth.value = date.getMonth()
  }
}, { immediate: true })

const weekLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const panelTitle = computed(() => {
  if (type === 'month') return String(viewYear.value)
  return `${viewYear.value} ${String(viewMonth.value + 1).padStart(2, '0')}`
})

interface DayCell {
  date: Date,
  current: boolean,
  selected: boolean,
  today: boolean,
}

const days = computed<DayCell[]>(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1)
  const offset = first.getDay()
  const today = new Date()
  const selected = currentDate.value
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(viewYear.value, viewMonth.value, 1 - offset + index)
    return {
      date,
      current: date.getMonth() === viewMonth.value,
      selected: isSameDay(date, selected),
      today: isSameDay(date, today),
    }
  })
})

const timeDisplay = computed(() => formatDate(currentDate.value ?? new Date(), 'HH:mm:ss'))

function toggle() {
  if (disabled) return
  open.value = !open.value
}

function prev() {
  if (type === 'month') {
    viewYear.value -= 1
  } else if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value -= 1
  } else {
    viewMonth.value -= 1
  }
}

function next() {
  if (type === 'month') {
    viewYear.value += 1
  } else if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value += 1
  } else {
    viewMonth.value += 1
  }
}

function commit(date: Date) {
  internalValue.value = valueFormat ? formatDate(date, valueFormat) : date
}

function selectDay(date: Date) {
  const previous = currentDate.value
  const nextDate = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    type === 'datetime' ? previous?.getHours() ?? 0 : 0,
    type === 'datetime' ? previous?.getMinutes() ?? 0 : 0,
    type === 'datetime' ? previous?.getSeconds() ?? 0 : 0,
  )
  viewYear.value = nextDate.getFullYear()
  viewMonth.value = nextDate.getMonth()
  commit(nextDate)
  if (type !== 'datetime') {
    open.value = false
  }
}

function selectMonth(month: number) {
  const previous = currentDate.value
  const nextDate = new Date(
    viewYear.value,
    month,
    1,
    previous?.getHours() ?? 0,
    previous?.getMinutes() ?? 0,
    previous?.getSeconds() ?? 0,
  )
  commit(nextDate)
  open.value = false
}

function onTimeInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  if (!raw) return
  const [hours, minutes, seconds] = raw.split(':').map(Number)
  const base = currentDate.value ?? new Date(viewYear.value, viewMonth.value, 1)
  const nextDate = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate(),
    hours || 0,
    minutes || 0,
    seconds || 0,
  )
  commit(nextDate)
}

function clear() {
  internalValue.value = null
}

function close() {
  open.value = false
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "date-picker",
      "description": "Box of the date picker control."
    }
  ]
}
</defs>

<template>
  <RBox
    v-on-click-outside="close"
    tag="div"
    graphics-selector="date-picker"
    :class="['r-date-picker', { 'is-open': open, 'is-disabled': disabled }]"
  >
    <div class="r-date-picker__trigger" @click="toggle">
      <RIcon :icon="Calendar" class="r-date-picker__icon" />
      <input
        class="r-date-picker__input"
        :value="inputDisplay"
        :placeholder="placeholder"
        :disabled="disabled"
        readonly
      >
      <button
        v-if="clearable && internalValue && !disabled"
        type="button"
        class="r-date-picker__clear"
        aria-label="Clear"
        @click.stop="clear"
      >
        <RIcon :icon="X" />
      </button>
    </div>
    <div v-if="open" class="r-date-picker__panel">
      <div class="r-date-picker__header">
        <button type="button" class="r-date-picker__nav" aria-label="Previous" @click="prev">
          <RIcon :icon="ChevronLeft" />
        </button>
        <span class="r-date-picker__title">{{ panelTitle }}</span>
        <button type="button" class="r-date-picker__nav" aria-label="Next" @click="next">
          <RIcon :icon="ChevronRight" />
        </button>
      </div>
      <div v-if="type === 'month'" class="r-date-picker__months">
        <button
          v-for="(label, index) in monthLabels"
          :key="label"
          type="button"
          class="r-date-picker__cell"
          :class="{ 'is-selected': currentDate && currentDate.getFullYear() === viewYear && currentDate.getMonth() === index }"
          @click="selectMonth(index)"
        >
          {{ label }}
        </button>
      </div>
      <template v-else>
        <div class="r-date-picker__weeks">
          <span v-for="label in weekLabels" :key="label">{{ label }}</span>
        </div>
        <div class="r-date-picker__days">
          <button
            v-for="cell in days"
            :key="cell.date.getTime()"
            type="button"
            class="r-date-picker__cell"
            :class="{ 'is-other': !cell.current, 'is-selected': cell.selected, 'is-today': cell.today }"
            @click="selectDay(cell.date)"
          >
            {{ cell.date.getDate() }}
          </button>
        </div>
      </template>
      <template v-if="type === 'datetime'">
        <label class="r-date-picker__time">
          <span>Time</span>
          <input type="time" step="1" :value="timeDisplay" @input="onTimeInput">
        </label>
        <div class="r-date-picker__footer">
          <button type="button" class="r-date-picker__ok" @click="close">OK</button>
        </div>
      </template>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-date-picker {
  position: relative;
  display: inline-block;
  &__trigger {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-inline: 8px;
    cursor: pointer;
  }
  &__input {
    @include reset.input;
    min-inline-size: 0;
    inline-size: 140px;
    padding: 2px 0;
    color: var(--r-common-color);
    background: transparent;
    font: inherit;
    cursor: pointer;
  }
  &__clear {
    @include reset.button;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &__panel {
    position: absolute;
    z-index: 10;
    inset-inline-start: 0;
    margin-block-start: 4px;
    padding: 8px;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
    inline-size: 260px;
  }
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-block-end: 4px;
  }
  &__nav {
    @include reset.button;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &__weeks,
  &__days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
  }
  &__weeks {
    opacity: 0.7;
    font-size: var(--r-common-small-font-size);
  }
  &__months {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    text-align: center;
  }
  &__cell {
    @include reset.button;
    padding: 2px;
    cursor: pointer;
    color: inherit;
    font: inherit;
    &:hover {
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
  }
  &__time {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-block-start: 8px;
  }
  &__footer {
    display: flex;
    justify-content: flex-end;
    margin-block-start: 8px;
  }
  &__ok {
    @include reset.button;
    border: 1px solid var(--r-common-color);
    padding: 2px 10px;
    cursor: pointer;
    color: inherit;
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
