<script lang="ts" setup>
import '../common/style.scss'
import { computed } from 'vue'
import RBox from '../box/index.vue'
import type { SizeProps } from '../common/utils'
import { useLocal } from '../common/utils'
import type { SegmentedOption } from './utils'

defineOptions({
  name: 'RSegmented',
})

const {
  block = false,
  disabled = false,
  modelValue,
  options = [],
  size,
} = defineProps<{
  /** Whether to display as block. */
  block?: boolean,
  /** Whether to disable the segmented control. */
  disabled?: boolean,
  /** Selected value. */
  modelValue?: string | number,
  /** Options of the segmented control. */
  options?: (string | number | SegmentedOption)[],
} & SizeProps>()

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

const normalizedOptions = computed<SegmentedOption[]>(() => {
  return options.map(option => typeof option === 'object'
    ? option
    : { label: String(option), value: option })
})

function select(option: SegmentedOption) {
  if (disabled || option.disabled) return
  internalValue.value = option.value
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "segmented",
      "description": "Box of the segmented control."
    }
  ]
}
</defs>

<template>
  <RBox
    tag="div"
    graphics-selector="segmented"
    role="radiogroup"
    :size="size"
    :class="['r-segmented', size, { 'is-block': block, 'is-disabled': disabled }]"
  >
    <button
      v-for="option in normalizedOptions"
      :key="String(option.value)"
      type="button"
      class="r-segmented__item"
      :class="{ 'is-selected': option.value === internalValue }"
      role="radio"
      :aria-checked="option.value === internalValue"
      :disabled="disabled || option.disabled"
      @click="select(option)"
    >
      <slot :item="option">{{ option.label ?? option.value }}</slot>
    </button>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  &.is-block {
    display: flex;
  }
  &__item {
    @include reset.button;
    flex: 1;
    padding: 2px 10px;
    cursor: pointer;
    color: inherit;
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &.is-selected {
      color: var(--r-common-primary-color);
      text-decoration: underline;
      font-weight: bold;
    }
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
