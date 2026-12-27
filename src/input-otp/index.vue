<script lang="ts" setup>
import '../common/style.scss'
import type { InputHTMLAttributes } from 'vue'
import { computed, h, nextTick, ref, watch } from 'vue'
import { useFormItem } from '../form/utils'

defineOptions({
  name: 'RInputOtp',
})

const {
  ariaLabel,
  disabled,
  id,
  inputmode,
  length = 6,
  mask = false,
  modelValue,
  name: userName,
  readonly = false,
  separator,
  size,
  type = 'outlined',
  validator = () => true,
} = defineProps<{
  /** Accessibility label of the OTP inputs. */
  ariaLabel?: string,
  /** Whether the OTP inputs are disabled. */
  disabled?: boolean,
  /** Native id attribute of the first input. */
  id?: string,
  /** Native inputmode attribute of the inputs. */
  inputmode?: InputHTMLAttributes['inputmode'],
  /**
   * Number of OTP fields.
   * @default 6
   */
  length?: number,
  /** Whether to mask the entered characters. */
  mask?: boolean,
  /** Value of the OTP fields. */
  modelValue?: string | number,
  /** Native name attribute of the inputs. */
  name?: string,
  /** Whether the OTP inputs are readonly. */
  readonly?: boolean,
  /** Size of the OTP fields. */
  size?: 'large' | 'default' | 'small',
  /**
   * Visual style of the OTP fields.
   * @default 'outlined'
   */
  type?: 'outlined' | 'filled' | 'underlined',
  /**
   * Whether a character is allowed to be entered.
   * @default () => true
   */
  validator?: (value: string) => boolean,
  /** The separator between OTP fields. */
  separator?: string | ((index: number) => unknown),
}>()

const emit = defineEmits<{
  /** Callback function triggered when the input is blurred. */
  (event: 'blur', payload: FocusEvent): void,
  /** Callback function triggered when the value is changed after blur. */
  (event: 'change', value: string): void,
  /** Callback function triggered when all fields are filled. */
  (event: 'finish', value: string): void,
  /** Callback function triggered when an input is focused. */
  (event: 'focus', payload: FocusEvent): void,
  /** Callback function triggered when the value is updated. */
  (event: 'update:modelValue', value: string): void,
}>()

defineSlots<{
  /** Custom separator between OTP fields. */
  separator?: (props: { index: number }) => any,
}>()

const { name, required } = useFormItem(() => userName)

const count = computed(() => Math.max(1, Math.floor(length)))

function toChars(value: string | number | undefined) {
  const text = value === undefined || value === null ? '' : String(value)
  return Array.from({ length: count.value }, (_, index) => text[index] ?? '')
}

const chars = ref<string[]>(toChars(modelValue))
const inputElements = ref<(HTMLInputElement | null)[]>([])

watch(() => modelValue, value => {
  const next = toChars(value)
  if (next.join('') !== chars.value.join('')) {
    chars.value = next
  }
})

watch(count, () => {
  chars.value = toChars(chars.value.join(''))
})

const value = computed(() => chars.value.join(''))

let lastEmitted = toChars(modelValue).join('')

function emitValue() {
  const next = value.value
  if (next !== lastEmitted) {
    lastEmitted = next
    emit('update:modelValue', next)
  }
  if (next.length === count.value && next && !next.includes('')) {
    emit('finish', next)
  }
}

function focusAt(index: number) {
  const input = inputElements.value[index]
  if (!input) return
  input.focus()
  input.select()
}

function setChar(index: number, char: string) {
  if (disabled || readonly) return
  const next = [...chars.value]
  next[index] = char
  chars.value = next
  emitValue()
}

function distribute(start: number, raw: string) {
  if (disabled || readonly) return
  const allowed = Array.from(raw).filter(char => validator(char))
  const next = [...chars.value]
  let cursor = start
  for (const char of allowed) {
    if (cursor >= count.value) break
    next[cursor] = char
    cursor += 1
  }
  chars.value = next
  emitValue()
  nextTick(() => {
    focusAt(Math.min(cursor, count.value - 1))
  })
}

function onInput(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  const raw = input.value
  if (raw.length > 1) {
    distribute(index, raw)
    input.value = chars.value[index] ?? ''
    return
  }
  const char = raw ? Array.from(raw).pop() ?? '' : ''
  if (char && !validator(char)) {
    input.value = chars.value[index] ?? ''
    return
  }
  setChar(index, char)
  input.value = char
  if (char && index < count.value - 1) {
    focusAt(index + 1)
  }
}

function onKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace') {
    if (!chars.value[index] && index > 0) {
      event.preventDefault()
      setChar(index - 1, '')
      focusAt(index - 1)
    } else if (chars.value[index]) {
      event.preventDefault()
      setChar(index, '')
    }
  } else if (event.key === 'Delete') {
    setChar(index, '')
  } else if (event.key === 'ArrowLeft' && index > 0) {
    event.preventDefault()
    focusAt(index - 1)
  } else if (event.key === 'ArrowRight' && index < count.value - 1) {
    event.preventDefault()
    focusAt(index + 1)
  } else if (event.key === 'Home') {
    event.preventDefault()
    focusAt(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    focusAt(count.value - 1)
  }
}

function onPaste(index: number, event: ClipboardEvent) {
  const text = event.clipboardData?.getData('text')
  if (!text) return
  event.preventDefault()
  distribute(index, text)
}

let initialValue = toChars(modelValue).join('')

function onFocus(event: FocusEvent) {
  initialValue = value.value
  const input = event.target as HTMLInputElement
  input.select()
  emit('focus', event)
}

function onBlur(event: FocusEvent) {
  emit('blur', event)
  if (value.value !== initialValue) {
    emit('change', value.value)
  }
}

function separatorContent(index: number) {
  const rendered = typeof separator === 'function' ? separator(index) : separator
  if (rendered === undefined || rendered === null || rendered === '') return undefined
  return typeof rendered === 'string' ? h('span', rendered) : rendered
}

function focus(index = 0) {
  focusAt(Math.min(Math.max(index, 0), count.value - 1))
}

function blur() {
  const input = inputElements.value.find(el => el && document.activeElement === el)
  input?.blur()
  if (!input) {
    inputElements.value.forEach(el => el?.blur())
  }
}

defineExpose({
  blur,
  focus,
  inputRefs: inputElements,
})
</script>

<template>
  <div
    :class="[
      'r-input-otp',
      `is-${type}`,
      size ? `is-${size}` : undefined,
      {
        'is-disabled': disabled,
        'is-readonly': readonly,
      },
    ]"
    role="group"
    :aria-label="ariaLabel"
  >
    <template v-for="(_, index) in count" :key="index">
      <label class="r-input-otp__field">
        <input
          :ref="el => { inputElements[index] = el as HTMLInputElement | null }"
          :id="index === 0 ? id : undefined"
          :type="mask ? 'password' : 'text'"
          :inputmode="inputmode"
          :name="name"
          :value="chars[index]"
          :disabled="disabled"
          :readonly="readonly"
          :required="index === 0 ? required : undefined"
          :aria-label="ariaLabel ? `${ariaLabel} ${index + 1}` : undefined"
          autocomplete="one-time-code"
          maxlength="1"
          class="r-input-otp__input"
          @input="onInput(index, $event)"
          @keydown="onKeydown(index, $event)"
          @paste="onPaste(index, $event)"
          @focus="onFocus"
          @blur="onBlur"
        >
      </label>
      <span v-if="index < count - 1" class="r-input-otp__separator">
        <slot name="separator" :index="index">
          <component :is="separatorContent(index)" v-if="separatorContent(index)" />
        </slot>
      </span>
    </template>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-input-otp {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  &__field {
    display: inline-flex;
  }
  &__input {
    @include reset.input;
    box-sizing: border-box;
    block-size: 40px;
    inline-size: 40px;
    border: var(--r-common-stroke-width) solid var(--r-common-color);
    color: var(--r-common-color);
    font: inherit;
    text-align: center;
    background: transparent;
    border-radius: 4px;
    transition: border-color 0.2s, box-shadow 0.2s;
    &:focus-visible {
      border-width: var(--r-common-emphasized-stroke-width);
      border-color: var(--r-common-primary-color);
      outline: none;
      box-shadow: 0 0 0 1px var(--r-common-primary-color);
    }
  }
  &.is-filled &__input {
    background: color-mix(in srgb, var(--r-common-color) 12%, transparent);
    border-color: transparent;
    &:focus-visible {
      background: transparent;
      border-color: var(--r-common-primary-color);
    }
  }
  &.is-underlined &__input {
    border-width: 0 0 var(--r-common-stroke-width) 0;
    border-radius: 0;
    &:focus-visible {
      border-bottom-width: var(--r-common-emphasized-stroke-width);
      box-shadow: none;
    }
  }
  &.is-large &__input {
    block-size: 48px;
    inline-size: 48px;
    font-size: var(--r-common-large-font-size);
  }
  &.is-small &__input {
    block-size: 32px;
    inline-size: 32px;
    font-size: var(--r-common-small-font-size);
  }
  &.is-disabled {
    opacity: 0.6;
    cursor: not-allowed;
    .r-input-otp__input {
      cursor: not-allowed;
    }
  }
  &.is-readonly .r-input-otp__input {
    cursor: default;
  }
  &__separator {
    display: inline-flex;
    align-items: center;
    color: var(--r-common-comment-color);
  }
}
</style>
