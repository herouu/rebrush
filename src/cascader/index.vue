<script lang="ts" setup>
import '../common/style.scss'
import { vOnClickOutside } from '@vueuse/components'
import { Check, ChevronDown, ChevronRight, X } from 'lucide'
import { computed, ref } from 'vue'
import RBox from '../box/index.vue'
import type { RValueOrKey } from '../common/key'
import { isTruthyBooleanish, useLocal } from '../common/utils'
import RIcon from '../icon/index.vue'
import type { CascaderOption } from './utils'
import { findCascaderLabel, findCascaderPath } from './utils'

defineOptions({
  name: 'RCascader',
})

const {
  clearable = false,
  disabled = false,
  modelValue,
  multiple = false,
  options = [],
  placeholder = 'Select',
} = defineProps<{
  /** Whether the cascader can be cleared. */
  clearable?: boolean,
  /** Whether to disable the cascader. */
  disabled?: boolean,
  /** Selected value(s). */
  modelValue?: RValueOrKey | RValueOrKey[],
  /** Whether multiple selection is enabled. */
  multiple?: boolean,
  /** Hierarchical options. */
  options?: CascaderOption[],
  /** Placeholder of the cascader. */
  placeholder?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the selected value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the selected value is changed. */
  (event: 'change', value: typeof modelValue): void,
}>()

const internalValue = useLocal({
  get: () => modelValue,
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const open = ref(false)
const activePath = ref<RValueOrKey[]>([])

const values = computed<RValueOrKey[]>(() => {
  if (Array.isArray(internalValue.value)) return internalValue.value
  return internalValue.value === undefined ? [] : [internalValue.value]
})

const displayText = computed(() => {
  return values.value
    .map(value => findCascaderLabel(options, value) ?? String(value))
    .join(', ')
})

const columns = computed<CascaderOption[][]>(() => {
  const result: CascaderOption[][] = [options]
  let current = options
  for (const key of activePath.value) {
    const matched = current.find(option => String(option.value) === String(key))
    if (matched?.children?.length) {
      current = matched.children
      result.push(current)
    } else {
      break
    }
  }
  return result
})

function toggle() {
  if (isTruthyBooleanish(disabled)) return
  if (!open.value) {
    const path = findCascaderPath(options, values.value[values.value.length - 1])
    activePath.value = path ?? []
  }
  open.value = !open.value
}

function selectOption(option: CascaderOption, level: number) {
  if (option.disabled) return
  activePath.value = activePath.value.slice(0, level).concat(option.value)
  if (option.children?.length) return
  if (multiple) {
    const current = values.value
    const exists = current.some(value => String(value) === String(option.value))
    internalValue.value = exists
      ? current.filter(value => String(value) !== String(option.value))
      : current.concat(option.value)
  } else {
    internalValue.value = option.value
    open.value = false
  }
}

function isSelected(option: CascaderOption) {
  return values.value.some(value => String(value) === String(option.value))
}

function clear(event: MouseEvent) {
  event.stopPropagation()
  internalValue.value = multiple ? [] : undefined
}

function close() {
  open.value = false
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "cascader",
      "description": "Box of the cascader control."
    }
  ]
}
</defs>

<template>
  <RBox
    v-on-click-outside="close"
    tag="div"
    graphics-selector="cascader"
    :class="['r-cascader', { 'is-open': open, 'is-disabled': disabled }]"
  >
    <button type="button" class="r-cascader__trigger" :disabled="isTruthyBooleanish(disabled)" @click="toggle">
      <span :class="['r-cascader__value', { 'is-placeholder': !displayText }]">
        {{ displayText || placeholder }}
      </span>
      <RIcon
        v-if="clearable && displayText && !isTruthyBooleanish(disabled)"
        :icon="X"
        class="r-cascader__clear"
        @click="clear"
      />
      <RIcon v-else :icon="ChevronDown" class="r-cascader__arrow" />
    </button>
    <div v-if="open" class="r-cascader__dropdown" role="listbox">
      <div v-for="(column, level) in columns" :key="level" class="r-cascader__column">
        <button
          v-for="option in column"
          :key="String(option.value)"
          type="button"
          class="r-cascader__option"
          :class="{ 'is-selected': isSelected(option), 'is-disabled': option.disabled }"
          :disabled="option.disabled"
          role="option"
          :aria-selected="isSelected(option)"
          @click="selectOption(option, level)"
        >
          <span>{{ option.label ?? option.value }}</span>
          <RIcon v-if="option.children?.length" :icon="ChevronRight" />
          <RIcon v-else-if="isSelected(option)" :icon="Check" />
        </button>
      </div>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-cascader {
  position: relative;
  display: inline-block;
  &__trigger {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    inline-size: 100%;
    min-inline-size: 180px;
    padding: 2px 8px;
    cursor: pointer;
    color: inherit;
    text-align: start;
  }
  &__value {
    flex: 1;
    &.is-placeholder {
      opacity: 0.5;
    }
  }
  &__clear,
  &__arrow {
    flex: none;
  }
  &__clear {
    cursor: pointer;
  }
  &__dropdown {
    position: absolute;
    z-index: 10;
    inset-inline-start: 0;
    margin-block-start: 4px;
    display: flex;
    border: 1px solid var(--r-common-color);
    background: var(--r-common-background-color);
  }
  &__column {
    min-inline-size: 120px;
    max-block-size: 220px;
    overflow: auto;
    & + & {
      border-inline-start: 1px solid var(--r-common-color);
    }
  }
  &__option {
    @include reset.button;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    inline-size: 100%;
    padding: 4px 8px;
    cursor: pointer;
    color: inherit;
    text-align: start;
    &.is-selected {
      font-weight: bold;
    }
    &.is-disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
