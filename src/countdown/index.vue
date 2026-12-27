<script lang="ts" setup>
import '../common/style.scss'
import type { CSSProperties } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({
  name: 'RCountdown',
})

const {
  format = 'HH:mm:ss',
  prefix,
  suffix,
  title,
  value,
  valueStyle,
} = defineProps<{
  /**
   * Format of the countdown display.
   * Supports `D`, `DD` for days, `H`, `HH`, `h`, `hh` for hours, `m`, `mm` for minutes, `s`, `ss` for seconds and `SSS` for milliseconds. Put literal text in square brackets.
   * @default 'HH:mm:ss'
   */
  format?: string,
  /** Prefix of the countdown value. */
  prefix?: string,
  /** Suffix of the countdown value. */
  suffix?: string,
  /** Title of the countdown. */
  title?: string,
  /** Target time of the countdown. */
  value?: number | string | Date | { valueOf(): number },
  /** Custom style of the countdown value. */
  valueStyle?: CSSProperties,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the time difference changes. */
  (event: 'change', value: number): void,
  /** Callback function triggered when the countdown ends. */
  (event: 'finish'): void,
}>()

defineSlots<{
  /** Prefix content of the countdown value. */
  prefix?: (props: {}) => any,
  /** Suffix content of the countdown value. */
  suffix?: (props: {}) => any,
  /** Title content of the countdown. */
  title?: (props: {}) => any,
}>()

function toTimestamp(input: typeof value) {
  if (input === undefined || input === null) return 0
  if (typeof input === 'number') return input
  if (input instanceof Date) return input.getTime()
  if (typeof input === 'string') {
    const numeric = Number(input)
    return Number.isFinite(numeric) && /^\d+$/.test(input.trim()) ? numeric : new Date(input).getTime()
  }
  if (typeof input === 'object') return Number(input)
  return 0
}

const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | undefined
let finished = false

const remaining = computed(() => Math.max(toTimestamp(value) - now.value, 0))

const displayValue = computed(() => {
  const totalMilliseconds = remaining.value
  const totalSeconds = Math.floor(totalMilliseconds / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const totalHours = Math.floor(totalSeconds / 3600)
  const hoursWithinDay = Math.floor(totalSeconds % 86400 / 3600)
  const minutes = Math.floor(totalSeconds % 3600 / 60)
  const seconds = totalSeconds % 60
  const milliseconds = totalMilliseconds % 1000
  const hours12 = (hoursWithinDay % 12) || 12
  const hasDayToken = /(^|[^\\])D{1,2}/.test(format)
  const hours = hasDayToken ? hoursWithinDay : totalHours
  const hours12Total = (hours % 12) || 12
  const pad = (num: number, length = 2) => String(num).padStart(length, '0')
  const meridiem = hours >= 12 ? 'PM' : 'AM'
  const tokens: Record<string, string> = {
    D: String(days),
    DD: pad(days),
    H: String(hours),
    HH: pad(hours),
    h: String(hasDayToken ? hours12 : hours12Total),
    hh: pad(hasDayToken ? hours12 : hours12Total),
    m: String(minutes),
    mm: pad(minutes),
    s: String(seconds),
    ss: pad(seconds),
    SSS: pad(milliseconds, 3),
    A: meridiem,
    a: meridiem.toLowerCase(),
  }
  return format.replace(/\[([^\]]*)]|SSS|DD|D|HH|H|hh|h|mm|m|ss|s|A|a/g, (token, literal: string | undefined) => {
    if (literal !== undefined) return literal
    return tokens[token] ?? token
  })
})

function startTimer() {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    now.value = Date.now()
    if (remaining.value <= 0) {
      if (timer) clearInterval(timer)
      timer = undefined
      if (!finished) {
        finished = true
        emit('change', 0)
        emit('finish')
      }
    }
  }, 100)
}

watch(() => value, () => {
  finished = false
  now.value = Date.now()
  startTimer()
  if (remaining.value <= 0 && !finished) {
    finished = true
    emit('change', 0)
    emit('finish')
  }
})

watch(displayValue, () => {
  if (remaining.value > 0) {
    emit('change', remaining.value)
  }
})

onMounted(() => {
  now.value = Date.now()
  startTimer()
  if (remaining.value <= 0 && !finished) {
    finished = true
    emit('finish')
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

defineExpose({
  displayValue,
})
</script>

<template>
  <div class="r-countdown">
    <div v-if="title || $slots.title" class="r-countdown__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="r-countdown__value" :style="valueStyle">
      <span v-if="prefix || $slots.prefix" class="r-countdown__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span class="r-countdown__number">{{ displayValue }}</span>
      <span v-if="suffix || $slots.suffix" class="r-countdown__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
  </div>
</template>

<style lang="scss">
.r-countdown {
  &__title {
    font-size: var(--r-common-small-font-size);
    opacity: 0.8;
  }
  &__value {
    display: flex;
    gap: 4px;
    align-items: baseline;
  }
  &__number {
    font-weight: bold;
    font-size: var(--r-common-large-font-size);
    font-variant-numeric: tabular-nums;
  }
}
</style>
