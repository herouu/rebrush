<script lang="ts" setup>
import '../common/style.scss'
import RDatePicker from '../date-picker/index.vue'

defineOptions({
  name: 'RDateTimePicker',
})

const props = defineProps<{
  /** Whether the date time picker can be cleared. */
  clearable?: boolean,
  /** Whether to disable the date time picker. */
  disabled?: boolean,
  /** Display format of the date time. */
  format?: string,
  /** Value of the date time picker. */
  modelValue?: Date | string | null,
  /** Placeholder of the date time picker. */
  placeholder?: string,
  /** Format of the emitted value. Emits a `Date` when omitted. */
  valueFormat?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the value is changed. */
  (event: 'update:modelValue', value: typeof props.modelValue): void,
  /** Callback function triggered when the value is changed. */
  (event: 'change', value: typeof props.modelValue): void,
}>()
</script>

<template>
  <RDatePicker
    v-bind="props"
    type="datetime"
    class="r-date-time-picker"
    @update:model-value="emit('update:modelValue', $event)"
    @change="emit('change', $event)"
  />
</template>
