<script lang="ts" setup>
import '../common/style.scss'
import { computed } from 'vue'
import type { RValueOrKey } from '../common/key'
import type { SizeProps } from '../common/utils'
import { useLocal } from '../common/utils'
import RCheckTag from './index.vue'

export interface CheckTagOption {
  label?: string,
  value: RValueOrKey,
  disabled?: boolean,
  type?: 'primary' | 'success' | 'info' | 'warning' | 'error',
}

defineOptions({
  name: 'RCheckTagGroup',
})

const {
  disabled = false,
  max,
  modelValue,
  options = [],
  size,
} = defineProps<{
  /** Whether to disable all check tags. */
  disabled?: boolean,
  /** Maximum number of checked tags. */
  max?: number,
  /** Checked values of the group. */
  modelValue?: RValueOrKey[],
  /** Options of the check tags. */
  options?: (CheckTagOption | string | number)[],
} & SizeProps>()

const emit = defineEmits<{
  /** Callback function triggered when the checked values are changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when the checked values are changed. */
  (event: 'change', value: typeof modelValue): void,
}>()

defineSlots<{
  /** Custom content of each check tag. */
  default?: (props: { option?: CheckTagOption }) => any,
}>()

const internalValue = useLocal({
  get: () => modelValue ?? [],
  set: value => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

const normalizedOptions = computed<CheckTagOption[]>(() => options.map(option => {
  if (typeof option === 'string' || typeof option === 'number') {
    return { label: String(option), value: option }
  }
  return option
}))

function isChecked(value: RValueOrKey) {
  return internalValue.value.some(item => String(item) === String(value))
}

function toggle(option: CheckTagOption, checked: boolean) {
  if (disabled || option.disabled) return
  if (checked) {
    if (max !== undefined && internalValue.value.length >= max) return
    internalValue.value = internalValue.value.concat(option.value)
  } else {
    internalValue.value = internalValue.value.filter(item => String(item) !== String(option.value))
  }
}
</script>

<template>
  <div class="r-check-tag-group">
    <template v-for="option in normalizedOptions" :key="String(option.value)">
      <RCheckTag
        :value="option.value"
        :checked="isChecked(option.value)"
        :disabled="disabled || option.disabled"
        :size="size"
        :type="option.type"
        @update:checked="toggle(option, $event)"
      >
        <slot :option="option">{{ option.label ?? option.value }}</slot>
      </RCheckTag>
    </template>
    <slot v-if="!normalizedOptions.length"></slot>
  </div>
</template>

<style lang="scss">
.r-check-tag-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
</style>
