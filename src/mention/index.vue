<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { computed, ref } from 'vue'
import { useLocal } from '../common/utils'
import RInput from '../input/index.vue'

defineOptions({
  name: 'RMention',
})

const {
  disabled = false,
  modelValue,
  options = [],
  placeholder,
  prefix = '@',
  rows = 3,
} = defineProps<{
  /** Whether to disable the mention. */
  disabled?: boolean,
  /** Value of the mention input. */
  modelValue?: string,
  /** Mention options. */
  options?: string[],
  /** Placeholder of the input. */
  placeholder?: string,
  /**
   * Trigger prefix character.
   * @default '@'
   */
  prefix?: string,
  /**
   * Number of rows of the textarea.
   * @default 3
   */
  rows?: number,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the input value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when an option is selected. */
  (event: 'select', value: string): void,
}>()

defineSlots<{
  /** Custom content of the mention option. */
  default?: (props: { item: string }) => any,
}>()

const internalValue = useLocal({
  get: () => modelValue ?? '',
  set: value => {
    emit('update:modelValue', value)
  },
})

const open = ref(false)

const queryInfo = computed(() => {
  const value = internalValue.value ?? ''
  const index = value.lastIndexOf(prefix)
  if (index === -1) return null
  const query = value.slice(index + prefix.length)
  if (/\s/.test(query)) return null
  return { index, query }
})

const suggestions = computed(() => {
  const query = queryInfo.value?.query ?? ''
  return options.filter(item => item.toLowerCase().includes(query.toLowerCase()))
})

function onInput(value: string | number | undefined) {
  internalValue.value = value === undefined ? '' : String(value)
  open.value = Boolean(queryInfo.value)
}

function select(item: string) {
  const info = queryInfo.value
  if (!info) return
  const value = internalValue.value ?? ''
  const next = `${value.slice(0, info.index)}${prefix}${item} ${value.slice(info.index + prefix.length + info.query.length)}`
  internalValue.value = next
  emit('select', item)
  open.value = false
}

function close() {
  open.value = false
}
</script>

<template>
  <div v-on-click-outside="close" class="r-mention">
    <RInput
      :lines="rows"
      :model-value="internalValue"
      :placeholder="placeholder"
      :disabled="disabled"
      @update:model-value="onInput"
    />
    <div v-if="open && suggestions.length" class="r-mention__dropdown" role="listbox">
      <button
        v-for="item in suggestions"
        :key="item"
        type="button"
        class="r-mention__option"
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

.r-mention {
  position: relative;
  display: inline-block;
  inline-size: 100%;
  &__dropdown {
    position: absolute;
    z-index: 10;
    inset-inline-start: 0;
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
