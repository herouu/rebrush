<script lang="ts" setup>
import '../common/style.scss'
import { X } from 'lucide'
import { computed, ref } from 'vue'
import RBox from '../box/index.vue'
import type { SizeProps } from '../common/utils'
import RIcon from '../icon/index.vue'
import RTag from '../tag/index.vue'

defineOptions({
  name: 'RInputTag',
})

const {
  allowDuplicate = false,
  clearable = false,
  disabled = false,
  max,
  modelValue,
  placeholder = '',
  size,
} = defineProps<{
  /** Whether duplicate tags are allowed. */
  allowDuplicate?: boolean,
  /** Whether the input can be cleared. */
  clearable?: boolean,
  /** Whether to disable the input. */
  disabled?: boolean,
  /** Maximum number of tags. */
  max?: number,
  /** Tags value. */
  modelValue?: (string | number)[],
  /** Placeholder of the input. */
  placeholder?: string,
} & SizeProps>()

const emit = defineEmits<{
  /** Callback function triggered when the tags value is changed. */
  (event: 'update:modelValue', value: typeof modelValue): void,
  /** Callback function triggered when a tag is added. */
  (event: 'add', value: string | number): void,
  /** Callback function triggered when a tag is removed. */
  (event: 'remove', value: string | number, index: number): void,
  /** Callback function triggered when the tags are committed. */
  (event: 'change', value: (string | number)[]): void,
}>()

const input = ref('')

const tags = computed(() => modelValue ?? [])

function update(next: (string | number)[]) {
  emit('update:modelValue', next)
  emit('change', next)
}

function addTag() {
  if (disabled) return
  const value = input.value.trim()
  if (!value) return
  if (typeof max === 'number' && tags.value.length >= max) return
  if (!allowDuplicate && tags.value.includes(value)) {
    input.value = ''
    return
  }
  update(tags.value.concat(value))
  emit('add', value)
  input.value = ''
}

function removeTag(index: number) {
  if (disabled) return
  const value = tags.value[index]
  update(tags.value.filter((_, i) => i !== index))
  emit('remove', value, index)
}

function clear() {
  if (disabled) return
  update([])
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ',') {
    event.preventDefault()
    addTag()
  } else if (event.key === 'Backspace' && !input.value && tags.value.length) {
    removeTag(tags.value.length - 1)
  }
}
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    {
      "name": "input-tag",
      "description": "Box of the input tag."
    }
  ]
}
</defs>

<template>
  <RBox
    graphics-selector="input-tag"
    :size="size"
    :class="['r-input-tag', size, { 'is-disabled': disabled }]"
  >
    <RTag
      v-for="(tag, index) in tags"
      :key="`${tag}-${index}`"
      class="r-input-tag__tag"
      closable
      @close="removeTag(index)"
    >
      {{ tag }}
    </RTag>
    <input
      v-model="input"
      class="r-input-tag__input"
      :placeholder="tags.length ? '' : placeholder"
      :disabled="disabled"
      :readonly="disabled"
      @keydown="onKeydown"
      @blur="addTag"
    >
    <button
      v-if="clearable && tags.length && !disabled"
      type="button"
      class="r-input-tag__clear"
      aria-label="Clear"
      @click="clear"
    >
      <RIcon :icon="X" />
    </button>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';

.r-input-tag {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-inline-size: 210px;
  padding-block: 2px;
  &__input {
    @include reset.input;
    flex: 1 1 60px;
    min-inline-size: 40px;
    padding-inline: 4px;
    color: var(--r-common-color);
    background: transparent;
    font: inherit;
    &::placeholder {
      color: var(--r-common-placeholder-color);
    }
  }
  &__clear {
    @include reset.button;
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    color: inherit;
  }
  &.is-disabled {
    opacity: 0.7;
  }
}
</style>
