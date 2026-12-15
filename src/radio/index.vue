<script lang="ts" setup>
import '../common/style.scss'
import { useCurrentElement, useFocusWithin } from '@vueuse/core'
import { Circle } from 'lucide'
import type { InputHTMLAttributes } from 'vue'
import { computed, inject, ref } from 'vue'
import RIcon from '../icon/index.vue'
import RText from '../text/index.vue'
import { isTruthyBooleanish, useLocal } from '../common/utils'
import { disabledInjection, modelInjection, multipleInjection } from '../checkbox/utils'

defineOptions({
  name: 'RRadio',
  model: {
    prop: 'checked',
    event: 'update:checked',
  },
})

interface InputProps {
  /** @ignore */
  disabled?: InputHTMLAttributes['disabled'],
  /** @ignore */
  name?: InputHTMLAttributes['name'],
  /** @ignore */
  required?: InputHTMLAttributes['required'],
  /** @ignore */
  value?: InputHTMLAttributes['value'],
}

const {
  checked = false,
  disabled: userDisabled = false,
  name,
  value,
} = defineProps<{
  /** Checked state of the radio. */
  checked?: boolean,
} & InputProps>()

const emit = defineEmits<{
  /** Callback function triggered when checked state is changed. */
  (event: 'update:checked', value: typeof checked): void,
}>()

defineSlots<{
  /** Label of the radio. */
  default?: (props: {}) => any,
}>()

const multiple = inject(multipleInjection, ref(false))
const groupModel = inject(modelInjection, ref(undefined))
const disabledByGroup = inject(disabledInjection, ref(false))

const disabled = computed(() => disabledByGroup.value || isTruthyBooleanish(userDisabled))
const radioValue = computed(() => value ?? (name ? `on-${name}` : 'on'))

const internalChecked = useLocal({
  get: () => {
    if (multiple.value === false && groupModel.value !== undefined) {
      return Array.isArray(groupModel.value) ? groupModel.value.includes(radioValue.value as never) : groupModel.value === radioValue.value
    }
    return checked
  },
  set: currentValue => {
    if (multiple.value === false) {
      if (currentValue) {
        groupModel.value = radioValue.value
      }
    }
    emit('update:checked', currentValue)
  },
})

const root = useCurrentElement<HTMLElement>()
const { focused } = useFocusWithin(root)
const focusedByTab = ref(false)
function onMousedown() { focusedByTab.value = false }
function onKeydown(event: KeyboardEvent) { if (event.key === 'Tab') focusedByTab.value = true }
function onBlur() { focusedByTab.value = false }
</script>

<template>
  <RText
    tag="label"
    :class="['r-radio', { 'is-checked': internalChecked, 'is-focused': focused, 'is-focused-by-tab': focused && focusedByTab, 'is-disabled': disabled }]"
    role="radio"
    :aria-checked="internalChecked"
    @blur.capture="onBlur"
    @keydown="onKeydown"
    @mousedown="onMousedown"
  >
    <input
      v-model="internalChecked"
      :value="value"
      :disabled="disabled"
      :name="name"
      type="radio"
      class="r-radio__input"
    >
    <RIcon :icon="Circle" class="r-radio__control" />
    <span class="r-radio__label"><slot></slot></span>
  </RText>
</template>

<style lang="scss">
.r-radio {
  --R-radio-color: var(--r-radio-color, var(--r-element-color));
  --R-radio-control-color: var(--r-radio-control-color, var(--R-radio-color));
  --r-icon-color: var(--R-radio-control-color);
  display: inline-flex;
  align-items: center;
  gap: var(--r-common-box-padding-inline);
  color: var(--R-radio-color);
  cursor: pointer;
  &.is-disabled { cursor: not-allowed; opacity: 0.8; }
  &.is-checked { --r-icon-line-width: 2px; }
}
.r-radio__input {
  position: absolute;
  block-size: 0;
  inline-size: 0;
  opacity: 0;
  pointer-events: none;
}
.r-radio__control { flex: none; }
.r-radio.is-focused-by-tab { outline: 1px dashed var(--R-radio-control-color); outline-offset: 2px; }
</style>
