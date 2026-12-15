<script lang="ts" setup>
import '../common/style.scss'
import { Minus, Plus } from 'lucide'
import { computed, ref } from 'vue'
import RBox from '../box/index.vue'
import { isTruthyBooleanish, useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RInputNumber',
})

const {
  controls = true,
  controlsPosition = '',
  disabled = false,
  max = Infinity,
  min = -Infinity,
  modelValue,
  name,
  placeholder,
  precision,
  readonly = false,
  step = 1,
  stepStrictly = false,
  valueOnClear = null,
} = defineProps<{
  /**
   * Whether to enable the control buttons.
   * @default true
   */
  controls?: boolean,
  /**
   * Position of the control buttons.
   * @default ''
   */
  controlsPosition?: '' | 'right',
  /** Whether to disable the input number. */
  disabled?: boolean | string,
  /**
   * Upper value bound.
   * @default Infinity
   */
  max?: number,
  /**
   * Lower value bound.
   * @default -Infinity
   */
  min?: number,
  /** Value of the input number. */
  modelValue?: number | null,
  /** Native input name. */
  name?: string,
  /** Placeholder of the input. */
  placeholder?: string,
  /** Precision of the value. */
  precision?: number,
  /** Whether the input is read-only. */
  readonly?: boolean,
  /**
   * Increment or decrement step.
   * @default 1
   */
  step?: number,
  /** Whether the value must be a multiple of `step`. */
  stepStrictly?: boolean,
  /** Value emitted when the input is cleared. */
  valueOnClear?: number | null,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the committed value is changed. */
  (event: 'change', currentValue: number | null, oldValue: number | null): void,
  /** Callback function triggered when the input is focused. */
  (event: 'focus', value: FocusEvent): void,
  /** Callback function triggered when the input is blurred. */
  (event: 'blur', value: FocusEvent): void,
}>()

const internalValue = useLocal({
  get: () => modelValue ?? null,
  set: value => {
    emit('update:modelValue', value)
  },
})

const rawText = ref<string | null>(null)

const displayValue = computed(() => {
  if (rawText.value !== null) return rawText.value
  return internalValue.value === null || internalValue.value === undefined ? '' : String(internalValue.value)
})

const isDisabled = computed(() => isTruthyBooleanish(disabled))
const decreaseDisabled = computed(() => isDisabled.value || (internalValue.value !== null && internalValue.value <= min))
const increaseDisabled = computed(() => isDisabled.value || (internalValue.value !== null && internalValue.value >= max))

function normalize(value: number) {
  let next = value
  if (stepStrictly && step > 0) {
    next = Math.round((next - min) / step) * step + min
  }
  if (typeof min === 'number' && next < min) next = min
  if (typeof max === 'number' && next > max) next = max
  if (typeof precision === 'number') {
    next = Number(next.toFixed(precision))
  } else {
    next = Number(next.toPrecision(12))
  }
  return next
}

function commit(value: number | null) {
  const oldValue = internalValue.value
  const nextValue = value === null || Number.isNaN(value) ? null : normalize(value)
  internalValue.value = nextValue
  if (oldValue !== nextValue) {
    emit('change', nextValue, oldValue)
  }
}

function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  rawText.value = raw
  if (raw === '') {
    internalValue.value = null
    return
  }
  const parsed = Number(raw)
  if (Number.isFinite(parsed)) {
    internalValue.value = normalize(parsed)
  }
}

function onBlur(event: FocusEvent) {
  rawText.value = null
  if (displayValue.value === '') {
    commit(valueOnClear)
  } else {
    const parsed = Number(displayValue.value)
    commit(Number.isFinite(parsed) ? parsed : valueOnClear)
  }
  emit('blur', event)
}

function onFocus(event: FocusEvent) {
  emit('focus', event)
}

function stepBy(delta: number) {
  if (isDisabled.value || readonly) return
  const current = internalValue.value ?? (Number.isFinite(min) ? min : 0)
  commit(current + delta)
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "input-number",
      "description": "Box of the input number."
    }
  ]
}
</defs>

<template>
  <RBox
    graphics-selector="input-number"
    class="r-input-number"
    :class="{ 'is-disabled': isDisabled, 'is-controls-right': controlsPosition === 'right' }"
  >
    <button
      v-if="controls && controlsPosition !== 'right'"
      type="button"
      class="r-input-number__button r-input-number__decrease"
      :disabled="decreaseDisabled"
      aria-label="Decrease"
      @click="stepBy(-step)"
    >
      <RIcon :icon="Minus" />
    </button>
    <input
      class="r-input-number__input"
      type="text"
      inputmode="decimal"
      :name="name"
      :placeholder="placeholder"
      :value="displayValue"
      :readonly="readonly"
      :disabled="isDisabled"
      @input="onInput"
      @blur="onBlur"
      @focus="onFocus"
    >
    <button
      v-if="controls && controlsPosition !== 'right'"
      type="button"
      class="r-input-number__button r-input-number__increase"
      :disabled="increaseDisabled"
      aria-label="Increase"
      @click="stepBy(step)"
    >
      <RIcon :icon="Plus" />
    </button>
    <div v-if="controls && controlsPosition === 'right'" class="r-input-number__controls">
      <button
        type="button"
        class="r-input-number__button"
        :disabled="increaseDisabled"
        aria-label="Increase"
        @click="stepBy(step)"
      >
        <RIcon :icon="Plus" />
      </button>
      <button
        type="button"
        class="r-input-number__button"
        :disabled="decreaseDisabled"
        aria-label="Decrease"
        @click="stepBy(-step)"
      >
        <RIcon :icon="Minus" />
      </button>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-input-number {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  &__input {
    @include reset.input;
    min-inline-size: 0;
    inline-size: 100px;
    padding-inline: 6px;
    color: var(--r-common-color);
    background: transparent;
    font: inherit;
    text-align: center;
  }
  &__button {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: inherit;
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
  &__controls {
    display: flex;
    flex-direction: column;
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
