<script lang="ts" setup>
import '../common/style.scss'
import { provide, ref, toRef } from 'vue'
import type { RValueOrKey } from '../common/key'
import { useLocal } from '../common/utils'
import RSpace from '../space/index.vue'
import { disabledInjection, modelInjection, multipleInjection } from '../checkbox/utils'

defineOptions({ name: 'RRadioGroup' })

const { disabled = false, modelValue } = defineProps<{
  /** Whether to disable all radio items. */
  disabled?: boolean,
  /** Value of the selected radio. */
  modelValue?: RValueOrKey | undefined,
}>()

const emit = defineEmits<{
  /** Callback function triggered when selection changes. */
  (event: 'update:modelValue', value: typeof modelValue): void,
}>()

defineSlots<{ default?: (props: {}) => any }>()

const model = useLocal({
  get: () => modelValue,
  set: value => { emit('update:modelValue', Array.isArray(value) ? value[0] : value) },
})

provide(multipleInjection, ref(false))
provide(modelInjection, model)
provide(disabledInjection, toRef(() => disabled))
</script>

<template>
  <RSpace tag="fieldset" class="r-radio-group" role="radiogroup">
    <slot></slot>
  </RSpace>
</template>

<style lang="scss">
@use '../common/_reset';
@layer roughness__base { .r-radio-group { @include reset.fieldset; } }
</style>
