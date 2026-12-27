<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { Check, ChevronDown, Loader, X } from 'lucide'
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import type { RValueOrKey } from '../common/key'
import { keyOf } from '../common/key'
import { isTruthyBooleanish, sentenceCase, useLocal } from '../common/utils'
import { useFormItem } from '../form/utils'
import { useGraphicsConfig } from '../graphics/utils'
import RIcon from '../icon/index.vue'
import RBox from '../box/index.vue'

defineOptions({
  name: 'RSelectV2',
})

type OptionValue = RValueOrKey

interface SelectOption {
  label: string,
  value: OptionValue,
  disabled: boolean,
}

interface SelectOptionInput {
  label?: string,
  value?: OptionValue,
  disabled?: boolean,
  [key: string]: unknown,
}

const {
  cache = 2,
  clearable = false,
  disabled = false,
  emptyText = 'No data',
  filterable = false,
  height = 274,
  itemHeight = 34,
  labelKey,
  loading = false,
  modelValue,
  multiple = false,
  name: userName,
  options = [],
  placeholder: userPlaceholder,
  props: optionProps,
  valueKey,
} = defineProps<{
  /**
   * Number of extra options rendered outside the visible viewport.
   * @default 2
   */
  cache?: number,
  /** Whether the select is clearable. */
  clearable?: boolean,
  /** Whether the select is disabled. */
  disabled?: boolean,
  /**
   * Text displayed when there are no options.
   * @default 'No data'
   */
  emptyText?: string,
  /** Whether to filter options by typing. */
  filterable?: boolean,
  /**
   * Maximum height of the dropdown in pixels.
   * @default 274
   */
  height?: number,
  /**
   * Height of each option in pixels.
   * @default 34
   */
  itemHeight?: number,
  /** Field name used as the option label. */
  labelKey?: string,
  /** Whether the select is loading. */
  loading?: boolean,
  /** Value of the select. */
  modelValue?: OptionValue | OptionValue[],
  /** Whether to support selecting multiple items. */
  multiple?: boolean,
  /** Native name attribute of the input. */
  name?: string,
  /** Options of the select. */
  options?: SelectOptionInput[],
  /** Placeholder of the select. */
  placeholder?: string,
  /** Field names of the option data. */
  props?: {
    label?: string,
    value?: string,
    disabled?: string,
  },
  /** Field name used as the option value. */
  valueKey?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the clear icon is clicked. */
  (event: 'clear'): void,
  /** Callback function triggered when the selected value is changed. */
  (event: 'change', value: typeof modelValue): void,
  /** Callback function triggered when the selected value is updated. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the dropdown visibility is changed. */
  (event: 'visible-change', visible: boolean): void,
}>()

defineSlots<{
  /** Custom content when there are no options. */
  empty?: (props: {}) => any,
  /** Custom content of each option. */
  option?: (props: { option: SelectOption, selected: boolean, disabled: boolean }) => any,
}>()

const { name, required } = useFormItem(() => userName)

const labelField = computed(() => optionProps?.label ?? labelKey ?? 'label')
const valueField = computed(() => optionProps?.value ?? valueKey ?? 'value')
const disabledField = computed(() => optionProps?.disabled ?? 'disabled')

const normalizedOptions = computed<SelectOption[]>(() => {
  return options.map((item, index) => {
    if (item === null || typeof item !== 'object') {
      const value = item as unknown as OptionValue
      return {
        label: String(value),
        value,
        disabled: false,
      }
    }
    const record = item as Record<string, unknown>
    const rawLabel = record[labelField.value]
    const rawValue = record[valueField.value]
    const value = (rawValue === undefined ? record.value ?? index : rawValue) as OptionValue
    return {
      label: String(rawLabel ?? rawValue ?? value),
      value,
      disabled: Boolean(record[disabledField.value]),
    }
  })
})

const state = ref(false)
const query = ref('')
const scrollTop = ref(0)

const filteredOptions = computed(() => {
  const text = query.value.trim().toLowerCase()
  if (!text) return normalizedOptions.value
  return normalizedOptions.value.filter(option => option.label.toLowerCase().includes(text))
})

const defaultModelValue = computed<OptionValue | OptionValue[] | undefined>(() => {
  if (multiple) {
    if (Array.isArray(modelValue)) return modelValue
    return modelValue === undefined ? [] : [modelValue]
  }
  return Array.isArray(modelValue) ? modelValue[0] : modelValue
})

const internalModelValue = useLocal({
  get: () => defaultModelValue.value,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

function isSelected(value: OptionValue) {
  const current = internalModelValue.value
  if (Array.isArray(current)) {
    return current.some(item => keyOf(item) === keyOf(value))
  }
  return current !== undefined && current !== null && keyOf(current) === keyOf(value)
}

const selectedOptions = computed(() => {
  const current = internalModelValue.value
  const values = Array.isArray(current) ? current : current === undefined || current === null ? [] : [current]
  return values.map(value => normalizedOptions.value.find(option => keyOf(option.value) === keyOf(value)) ?? {
    label: keyOf(value),
    value,
    disabled: false,
  })
})

const displayText = computed(() => selectedOptions.value.map(option => option.label).join(', '))

const placeholder = computed(() => {
  return userPlaceholder ?? (typeof name.value === 'string' ? sentenceCase(`select-${name.value}`) : undefined)
})

const activeIndex = ref(-1)
const input = useTemplateRef<HTMLInputElement>('input')
const listRef = useTemplateRef<HTMLElement>('list')

const dropdownHeight = computed(() => Math.min(height, Math.max(filteredOptions.value.length, 1) * itemHeight))
const totalHeight = computed(() => filteredOptions.value.length * itemHeight)

const startIndex = computed(() => {
  return Math.max(0, Math.floor(scrollTop.value / itemHeight) - cache)
})

const endIndex = computed(() => {
  return Math.min(
    filteredOptions.value.length,
    Math.ceil((scrollTop.value + dropdownHeight.value) / itemHeight) + cache,
  )
})

const visibleOptions = computed(() => {
  return filteredOptions.value.slice(startIndex.value, endIndex.value)
})

function open() {
  if (isTruthyBooleanish(disabled) || loading) return
  if (state.value) return
  state.value = true
  emit('visible-change', true)
  scrollTop.value = 0
  query.value = ''
  activeIndex.value = filteredOptions.value.findIndex(option => isSelected(option.value))
  nextTick(() => {
    if (filterable) {
      input.value?.focus()
    }
    scrollToActive()
  })
}

function close() {
  if (!state.value) return
  state.value = false
  emit('visible-change', false)
  query.value = ''
  activeIndex.value = -1
}

function toggle() {
  if (state.value) {
    close()
  } else {
    open()
  }
}

function clear() {
  internalModelValue.value = multiple ? [] : undefined
  emit('clear')
  close()
}

function selectOption(option: SelectOption) {
  if (option.disabled) return
  if (multiple) {
    const current = Array.isArray(internalModelValue.value) ? [...internalModelValue.value] : []
    const index = current.findIndex(item => keyOf(item) === keyOf(option.value))
    if (index === -1) {
      current.push(option.value)
    } else {
      current.splice(index, 1)
    }
    internalModelValue.value = current
    query.value = ''
    scrollTop.value = 0
    nextTick(() => input.value?.focus())
  } else {
    internalModelValue.value = option.value
    close()
  }
}

function onScroll(event: Event) {
  scrollTop.value = (event.target as HTMLElement).scrollTop
}

function scrollToActive() {
  if (activeIndex.value < 0) return
  const targetTop = activeIndex.value * itemHeight
  const list = listRef.value
  if (!list) return
  if (targetTop < list.scrollTop) {
    list.scrollTop = targetTop
  } else if (targetTop + itemHeight > list.scrollTop + dropdownHeight.value) {
    list.scrollTop = targetTop + itemHeight - dropdownHeight.value
  }
  scrollTop.value = list.scrollTop
}

function moveActive(step: number) {
  if (!filteredOptions.value.length) return
  let index = activeIndex.value
  for (let i = 0; i < filteredOptions.value.length; i += 1) {
    index = (index + step + filteredOptions.value.length) % filteredOptions.value.length
    if (!filteredOptions.value[index]?.disabled) break
  }
  activeIndex.value = index
  nextTick(scrollToActive)
}

function onInput(event: Event) {
  query.value = (event.target as HTMLInputElement).value
  scrollTop.value = 0
  activeIndex.value = filteredOptions.value.length ? 0 : -1
  const list = listRef.value
  if (list) list.scrollTop = 0
  open()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (!state.value) {
      open()
    } else {
      moveActive(1)
    }
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (state.value) moveActive(-1)
  } else if (event.key === 'Enter') {
    if (state.value) {
      event.preventDefault()
      const option = filteredOptions.value[activeIndex.value]
      if (option) selectOption(option)
    }
  } else if (event.key === 'Escape') {
    close()
  } else if (event.key === 'Backspace' && multiple && query.value === '' && input.value) {
    const current = Array.isArray(internalModelValue.value) ? [...internalModelValue.value] : []
    if (current.length) {
      current.pop()
      internalModelValue.value = current
    }
  }
}

watch(filteredOptions, items => {
  if (!state.value) return
  if (activeIndex.value >= items.length) {
    activeIndex.value = items.length ? 0 : -1
  }
})

watch(() => options, () => {
  scrollTop.value = 0
})

useGraphicsConfig({
  include: ['select-v2.dropdown'],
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
    open()
  },
})
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "select-v2",
      "description": "Box of the virtualized select control."
    },
    {
      "name": "select-v2.dropdown",
      "description": "Box of the virtualized select dropdown menu."
    }
  ]
}
</defs>

<template>
  <RBox
    v-on-click-outside.bubble="close"
    tag="label"
    graphics-selector="select-v2"
    :class="[
      'r-select-v2',
      {
        'is-disabled': disabled,
        'is-filterable': filterable,
        'is-loading': loading,
        'is-multiple': multiple,
        'is-open': state,
      },
    ]"
    role="combobox"
    aria-haspopup="listbox"
    :aria-expanded="state"
    :aria-required="required"
    :aria-busy="loading"
  >
    <div class="r-select-v2__trigger" @click="open">
      <input
        ref="input"
        :value="state && filterable ? query : displayText"
        :placeholder="selectedOptions.length ? '' : placeholder"
        :disabled="disabled"
        :readonly="!filterable"
        :name="name"
        class="r-select-v2__input"
        @input="onInput"
        @keydown="onKeydown"
        @focus="open"
      >
      <RIcon v-if="loading" :icon="Loader" class="r-select-v2__icon r-select-v2__loading-icon" />
      <RIcon
        v-else-if="clearable && selectedOptions.length && !disabled"
        :icon="X"
        class="r-select-v2__icon r-select-v2__clear"
        role="button"
        aria-label="Clear"
        @click.stop="clear"
      />
      <RIcon
        v-else
        :icon="ChevronDown"
        class="r-select-v2__icon r-select-v2__arrow"
        @click.stop="toggle"
      />
    </div>
    <div
      v-show="state"
      ref="list"
      class="r-select-v2__dropdown"
      :style="{ height: `${dropdownHeight}px` }"
      role="listbox"
      @scroll="onScroll"
    >
      <div v-if="!filteredOptions.length" class="r-select-v2__empty">
        <slot name="empty">{{ emptyText }}</slot>
      </div>
      <div v-else class="r-select-v2__list" :style="{ height: `${totalHeight}px` }">
        <div
          v-for="(option, index) in visibleOptions"
          :key="keyOf(option.value)"
          role="option"
          :aria-selected="isSelected(option.value)"
          :class="[
            'r-select-v2__option',
            {
              'is-active': startIndex + index === activeIndex,
              'is-disabled': option.disabled,
              'is-selected': isSelected(option.value),
            },
          ]"
          :style="{ top: `${(startIndex + index) * itemHeight}px`, height: `${itemHeight}px`, lineHeight: `${itemHeight}px` }"
          @mouseenter="activeIndex = startIndex + index"
          @click.stop="selectOption(option)"
        >
          <slot name="option" :option="option" :selected="isSelected(option.value)" :disabled="option.disabled">
            <span class="r-select-v2__option-label">{{ option.label }}</span>
          </slot>
          <RIcon v-if="isSelected(option.value)" :icon="Check" class="r-select-v2__check" />
        </div>
      </div>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_partials';
@use '../common/_reset';

.r-select-v2 {
  position: relative;
  display: inline-block;
  box-sizing: border-box;
  min-block-size: var(--r-common-line-height);
  inline-size: 210px;
  padding-block: var(--r-common-box-padding-block);
  padding-inline: var(--r-common-box-padding-inline) calc(var(--r-common-box-padding-inline) - (1em + 4px) / 2);
  &:has(.r-select-v2__input:focus-visible) {
    --r-box-border-width: var(--r-common-emphasized-stroke-width);
  }
  &.is-open {
    z-index: var(--r-common-overlay-z-index);
  }
  &.is-disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  &__trigger {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  &__input {
    @include reset.input;
    flex: 1;
    inline-size: 100%;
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
    --R-icon-stroke-width: var(--r-common-stroke-width);
    --r-element-font-size: calc(1em + 4px);
    flex: none;
    margin-inline-start: calc(var(--r-common-box-padding-inline) - (1em + 4px) / 2 - 4px);
    color: var(--r-common-color);
  }
  &__loading-icon {
    @include partials.loading-spinner();
  }
  &__clear,
  &__arrow {
    cursor: pointer;
  }
  &__dropdown {
    position: absolute;
    inset-block-start: calc(100% + 4px);
    inset-inline: 0;
    z-index: var(--r-common-overlay-z-index);
    box-sizing: border-box;
    padding-block: 4px;
    border: var(--r-common-stroke-width) solid var(--r-common-color);
    overflow: auto;
    background: var(--r-common-background-color);
    scrollbar-width: thin;
  }
  &__list {
    position: relative;
  }
  &__option {
    position: absolute;
    inset-inline: 0;
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    padding-inline: 12px;
    color: var(--r-common-color);
    white-space: nowrap;
    cursor: pointer;
    &.is-active {
      background: color-mix(in srgb, var(--r-common-color) 10%, transparent);
    }
    &.is-selected {
      color: var(--r-common-primary-color);
      font-weight: bold;
    }
    &.is-disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
  &__option-label {
    text-overflow: ellipsis;
    overflow: hidden;
  }
  &__check {
    flex: none;
  }
  &__empty {
    padding-block: 8px;
    color: var(--r-common-comment-color);
    text-align: center;
  }
}
</style>
