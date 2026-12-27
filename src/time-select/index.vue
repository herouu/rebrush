<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { ChevronDown, X } from 'lucide'
import { computed, ref, useTemplateRef, watch } from 'vue'
import RBox from '../box/index.vue'
import { sentenceCase, useLocal } from '../common/utils'
import { useFormItem } from '../form/utils'
import { useGraphicsConfig } from '../graphics/utils'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RTimeSelect',
})

const {
  clearable = true,
  disabled = false,
  editable = true,
  end = '18:00',
  format = 'HH:mm',
  includeEndTime = false,
  maxTime,
  minTime,
  modelValue,
  name: userName,
  placeholder: userPlaceholder,
  size,
  start = '09:00',
  step = '00:30',
} = defineProps<{
  /** Whether the time select can be cleared. */
  clearable?: boolean,
  /** Whether the time select is disabled. */
  disabled?: boolean,
  /**
   * Whether the input is editable.
   * @default true
   */
  editable?: boolean,
  /**
   * End time of the options.
   * @default '18:00'
   */
  end?: string,
  /**
   * Format of the displayed time.
   * @default 'HH:mm'
   */
  format?: string,
  /** Whether to include the end time in the options. */
  includeEndTime?: boolean,
  /** Maximum time. Any time after this time will be disabled. */
  maxTime?: string,
  /** Minimum time. Any time before this time will be disabled. */
  minTime?: string,
  /** Value of the time select. */
  modelValue?: string,
  /** Native name attribute of the input. */
  name?: string,
  /** Placeholder of the time select. */
  placeholder?: string,
  /** Size of the input. */
  size?: 'large' | 'default' | 'small',
  /**
   * Start time of the options.
   * @default '09:00'
   */
  start?: string,
  /**
   * Interval between the options.
   * @default '00:30'
   */
  step?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the input is blurred. */
  (event: 'blur', payload: FocusEvent): void,
  /** Callback function triggered when the value is changed. */
  (event: 'change', value: string | undefined): void,
  /** Callback function triggered when the clear icon is clicked. */
  (event: 'clear'): void,
  /** Callback function triggered when the input is focused. */
  (event: 'focus', payload: FocusEvent): void,
  /** Callback function triggered when the selected time is changed. */
  (event: 'update:modelValue', value: string | undefined): void,
}>()

defineSlots<{
  /** Custom content of each option. */
  default?: (props: { value: string, label: string }) => any,
}>()

const { name, required } = useFormItem(() => userName)

function parseTime(value: string) {
  const matched = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(value.trim())
  if (!matched) return undefined
  return Number(matched[1]) * 60 + Number(matched[2]) + Number(matched[3] ?? 0) / 60
}

function formatTime(totalMinutes: number, templateString: string) {
  const rounded = Math.round(totalMinutes)
  const hours24 = Math.floor(rounded / 60) % 24
  const minutes = rounded % 60
  const hours12 = hours24 % 12 || 12
  const meridiem = hours24 >= 12 ? 'PM' : 'AM'
  const tokens: Record<string, string> = {
    HH: String(hours24).padStart(2, '0'),
    H: String(hours24),
    hh: String(hours12).padStart(2, '0'),
    h: String(hours12),
    mm: String(minutes).padStart(2, '0'),
    m: String(minutes),
    A: meridiem,
    a: meridiem.toLowerCase(),
  }
  return templateString.replace(/HH|H|hh|h|mm|m|A|a/g, token => tokens[token] ?? token)
}

const allOptions = computed(() => {
  const startMinutes = parseTime(start)
  const endMinutes = parseTime(end)
  const stepMinutes = parseTime(step)
  if (startMinutes === undefined || endMinutes === undefined || stepMinutes === undefined || stepMinutes <= 0) {
    return []
  }
  const min = minTime ? parseTime(minTime) : undefined
  const max = maxTime ? parseTime(maxTime) : undefined
  const result: { value: string, label: string, minutes: number }[] = []
  const limit = includeEndTime ? endMinutes + 0.0001 : endMinutes
  for (let minutes = startMinutes; minutes < limit; minutes += stepMinutes) {
    if (min !== undefined && minutes < min) continue
    if (max !== undefined && minutes > max) continue
    const value = formatTime(minutes, 'HH:mm')
    result.push({
      value,
      label: formatTime(minutes, format),
      minutes,
    })
  }
  return result
})

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const displayLabel = computed(() => {
  if (!internalValue.value) return ''
  const minutes = parseTime(internalValue.value)
  return minutes === undefined ? internalValue.value : formatTime(minutes, format)
})

const placeholder = computed(() => {
  return userPlaceholder ?? (typeof name.value === 'string' ? sentenceCase(`select-${name.value}`) : undefined)
})

const input = useTemplateRef<HTMLInputElement>('input')
const open = ref(false)
const query = ref('')

const filteredOptions = computed(() => {
  if (!open.value) return allOptions.value
  const text = query.value.trim().toLowerCase()
  if (!text || text === displayLabel.value.toLowerCase()) return allOptions.value
  return allOptions.value.filter(option => option.label.toLowerCase().includes(text) || option.value.includes(text))
})

function selectOption(option: { value: string }) {
  internalValue.value = option.value
  query.value = ''
  open.value = false
}

function toggle() {
  if (disabled) return
  open.value = !open.value
  if (open.value) {
    query.value = displayLabel.value
    input.value?.focus()
  }
}

function close() {
  open.value = false
  query.value = ''
}

function clear() {
  internalValue.value = undefined
  query.value = ''
  open.value = false
  emit('clear')
}

function onInput(event: Event) {
  if (!editable) return
  query.value = (event.target as HTMLInputElement).value
  open.value = true
}

function onFocus(event: FocusEvent) {
  emit('focus', event)
  if (editable) {
    query.value = displayLabel.value
  }
}

function onBlur(event: FocusEvent) {
  emit('blur', event)
  if (!open.value) {
    query.value = ''
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    open.value = true
    if (!query.value) query.value = displayLabel.value
  } else if (event.key === 'Enter') {
    if (open.value) {
      event.preventDefault()
      const first = query.value ? filteredOptions.value[0] : undefined
      if (first) {
        selectOption(first)
      } else {
        close()
      }
    }
  } else if (event.key === 'Escape') {
    close()
    input.value?.blur()
  }
}

watch(() => modelValue, () => {
  if (!open.value) query.value = ''
})

useGraphicsConfig({
  include: ['time-select.dropdown'],
  options: {
    fill: 'var(--r-common-background-color)',
    fillStyle: 'solid',
  },
})

defineExpose({
  blur() {
    input.value?.blur()
  },
  focus() {
    input.value?.focus()
  },
})
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "time-select",
      "description": "Box of the time select control."
    },
    {
      "name": "time-select.dropdown",
      "description": "Box of the time select dropdown menu."
    }
  ]
}
</defs>

<template>
  <RBox
    v-on-click-outside.bubble="close"
    tag="div"
    graphics-selector="time-select"
    :class="[
      'r-time-select',
      size,
      {
        'is-disabled': disabled,
        'is-open': open,
      },
    ]"
  >
    <div class="r-time-select__control">
      <input
        ref="input"
        :value="open && editable ? query : displayLabel"
        :placeholder="placeholder"
        :disabled="disabled"
        :name="name"
        :required="required"
        :readonly="!editable"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="open"
        class="r-time-select__input"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @click="toggle"
        @keydown="onKeydown"
      >
      <RIcon
        v-if="clearable && internalValue && !disabled"
        :icon="X"
        class="r-time-select__icon r-time-select__clear"
        role="button"
        aria-label="Clear"
        @click.stop="clear"
      />
      <RIcon v-else :icon="ChevronDown" class="r-time-select__icon" />
    </div>
    <div v-show="open" class="r-time-select__dropdown" role="listbox">
      <div v-if="!filteredOptions.length" class="r-time-select__empty">No matching time</div>
      <button
        v-for="option in filteredOptions"
        :key="option.value"
        type="button"
        role="option"
        :aria-selected="option.value === internalValue"
        :class="['r-time-select__option', { 'is-selected': option.value === internalValue }]"
        @click="selectOption(option)"
      >
        <slot :value="option.value" :label="option.label">{{ option.label }}</slot>
      </button>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-time-select {
  position: relative;
  display: inline-flex;
  box-sizing: border-box;
  min-block-size: var(--r-common-line-height);
  inline-size: 210px;
  padding-block: var(--r-common-box-padding-block);
  padding-inline: var(--r-common-box-padding-inline);
  &:has(.r-time-select__input:focus-visible) {
    --r-box-border-width: var(--r-common-emphasized-stroke-width);
  }
  &.is-open {
    z-index: var(--r-common-overlay-z-index);
  }
  &.is-disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  &__control {
    display: flex;
    gap: 4px;
    align-items: center;
    inline-size: 100%;
  }
  &__input {
    @include reset.input;
    flex: 1;
    min-inline-size: 0;
    color: var(--r-common-color);
    cursor: pointer;
    &::placeholder {
      color: var(--r-common-placeholder-color);
    }
    &:disabled {
      cursor: not-allowed;
      text-decoration-line: line-through;
    }
  }
  &__icon {
    --r-element-font-size: calc(1em + 4px);
    flex: none;
    color: var(--r-common-color);
  }
  &__clear {
    cursor: pointer;
  }
  &__dropdown {
    position: absolute;
    inset-block-start: calc(100% + 4px);
    inset-inline: 0;
    z-index: var(--r-common-overlay-z-index);
    box-sizing: border-box;
    max-block-size: 240px;
    padding-block: 4px;
    border: var(--r-common-stroke-width) solid var(--r-common-color);
    overflow: auto;
    background: var(--r-common-background-color);
  }
  &__option {
    @include reset.button;
    display: block;
    box-sizing: border-box;
    inline-size: 100%;
    padding-block: 2px;
    padding-inline: 12px;
    color: var(--r-common-color);
    text-align: start;
    cursor: pointer;
    &:hover {
      background: color-mix(in srgb, var(--r-common-color) 10%, transparent);
    }
    &.is-selected {
      color: var(--r-common-primary-color);
      font-weight: bold;
    }
  }
  &__empty {
    padding-block: 4px;
    padding-inline: 12px;
    color: var(--r-common-comment-color);
    text-align: center;
  }
  &.large &__input {
    font-size: var(--r-common-large-font-size);
  }
  &.small &__input {
    font-size: var(--r-common-small-font-size);
  }
}
</style>
