<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { X } from 'lucide'
import { computed, ref } from 'vue'
import { useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import RInput from '../input/index.vue'

defineOptions({
  name: 'RAutocomplete',
})

const {
  clearable = false,
  disabled = false,
  fetchSuggestions,
  modelValue,
  options = [],
  placeholder,
  triggerOnFocus = true,
} = defineProps<{
  /** Whether the input can be cleared. */
  clearable?: boolean,
  /** Whether to disable the autocomplete. */
  disabled?: boolean,
  /** Custom suggestion fetch function. */
  fetchSuggestions?: (query: string) => string[] | Promise<string[]>,
  /** Value of the input. */
  modelValue?: string,
  /** Suggestion options. */
  options?: string[],
  /** Placeholder of the input. */
  placeholder?: string,
  /** Whether to show suggestions when the input is focused. */
  triggerOnFocus?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the input value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when an option is selected. */
  (event: 'select', value: string): void,
  /** Callback function triggered when the input value is committed. */
  (event: 'change', value: string): void,
}>()

defineSlots<{
  /** Custom content of the suggestion. */
  default?: (props: { item: string }) => any,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
  },
})

const open = ref(false)
const fetched = ref<string[]>([])

const suggestions = computed(() => {
  const query = internalValue.value ?? ''
  const source = fetchSuggestions ? fetched.value : options
  if (!query) return source
  return source.filter(item => item.toLowerCase().includes(query.toLowerCase()))
})

async function onInput(value: string | number | undefined) {
  const query = value === undefined ? '' : String(value)
  internalValue.value = query
  emit('change', query)
  if (fetchSuggestions) {
    const result = await fetchSuggestions(query)
    fetched.value = Array.isArray(result) ? result : []
  }
  open.value = true
}

function onFocus() {
  if (triggerOnFocus) {
    open.value = true
  }
}

function select(item: string) {
  internalValue.value = item
  emit('change', item)
  emit('select', item)
  open.value = false
}

function clear() {
  internalValue.value = ''
  emit('change', '')
  open.value = false
}

function close() {
  open.value = false
}
</script>

<template>
  <div v-on-click-outside="close" class="r-autocomplete">
    <RInput
      :model-value="internalValue"
      :placeholder="placeholder"
      :disabled="disabled"
      class="r-autocomplete__input"
      @update:model-value="onInput"
      @focus="onFocus"
    />
    <button
      v-if="clearable && internalValue && !disabled"
      type="button"
      class="r-autocomplete__clear"
      aria-label="Clear"
      @click="clear"
    >
      <RIcon :icon="X" />
    </button>
    <div v-if="open && suggestions.length" class="r-autocomplete__dropdown" role="listbox">
      <button
        v-for="item in suggestions"
        :key="item"
        type="button"
        class="r-autocomplete__option"
        role="option"
        @mousedown.prevent="select(item)"
      >
        <slot :item="item">{{ item }}</slot>
      </button>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-autocomplete {
  position: relative;
  display: inline-block;
  &__clear {
    @include reset.button;
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: 8px;
    display: inline-flex;
    transform: translateY(-50%);
    cursor: pointer;
    color: inherit;
  }
  &__dropdown {
    position: absolute;
    z-index: 10;
    inset-inline: 0;
    margin-block-start: 4px;
    padding: 4px;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
    max-block-size: 200px;
    overflow: auto;
  }
  &__option {
    @include reset.button;
    display: block;
    inline-size: 100%;
    padding: 4px 8px;
    text-align: start;
    cursor: pointer;
    color: inherit;
    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
