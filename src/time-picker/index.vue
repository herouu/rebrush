<script lang="ts" setup>
import '../common/style.scss'
import { Clock, X } from 'lucide'
import { computed } from 'vue'
import RBox from '../box/index.vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RTimePicker',
})

const {
  clearable = false,
  disabled = false,
  format = 'HH:mm:ss',
  modelValue,
  placeholder,
} = defineProps<{
  /** Whether the time picker can be cleared. */
  clearable?: boolean,
  /** Whether to disable the time picker. */
  disabled?: boolean,
  /**
   * Time format used for display.
   * @default 'HH:mm:ss'
   */
  format?: string,
  /** Value of the time picker. */
  modelValue?: string,
  /** Placeholder of the time picker. */
  placeholder?: string,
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

const includeSeconds = computed(() => format.includes('s'))

function onInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value
  internalValue.value = raw && includeSeconds.value && raw.length === 5 ? `${raw}:00` : raw
}

function clear() {
  internalValue.value = ''
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "time-picker",
      "description": "Box of the time picker."
    }
  ]
}
</defs>

<template>
  <RBox
    graphics-selector="time-picker"
    tag="label"
    :class="['r-time-picker', { 'is-disabled': disabled }]"
  >
    <RIcon :icon="Clock" class="r-time-picker__icon" />
    <input
      class="r-time-picker__input"
      type="time"
      step="1"
      :value="internalValue ?? ''"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="onInput"
    >
    <button
      v-if="clearable && internalValue && !disabled"
      type="button"
      class="r-time-picker__clear"
      aria-label="Clear"
      @click.prevent="clear"
    >
      <RIcon :icon="X" />
    </button>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-time-picker {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-inline: 8px;
  &__input {
    @include reset.input;
    min-inline-size: 0;
    inline-size: 110px;
    padding: 2px 0;
    color: var(--r-common-color);
    background: transparent;
    font: inherit;
  }
  &__clear {
    @include reset.button;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
