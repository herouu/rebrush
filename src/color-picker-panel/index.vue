<script lang="ts" setup>
import '../common/style.scss'
import { colord } from 'colord'
import { computed, ref, useTemplateRef, watch } from 'vue'

defineOptions({
  name: 'RColorPickerPanel',
})

const {
  border = true,
  colorFormat = 'hex',
  disabled = false,
  modelValue,
  predefine,
  showAlpha = false,
} = defineProps<{
  /** Whether the panel is bordered. */
  border?: boolean,
  /**
   * Format of the emitted color value.
   * @default 'hex'
   */
  colorFormat?: 'hex' | 'rgb' | 'hsl' | 'hsv',
  /** Whether the color picker panel is disabled. */
  disabled?: boolean,
  /** Value of the color picker panel. */
  modelValue?: string,
  /** Predefined color options. */
  predefine?: string[],
  /** Whether to display the alpha slider. */
  showAlpha?: boolean,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the color is changed. */
  (event: 'change', value: string): void,
  /** Callback function triggered when the color is updated. */
  (event: 'update:modelValue', value: string): void,
}>()

defineSlots<{
  /** Content appended after the color input. */
  footer?: (props: {}) => any,
}>()

interface HsvState {
  h: number,
  s: number,
  v: number,
  a: number,
}

function parseColor(value: string | undefined): HsvState {
  const parsed = colord(value && value.trim() ? value : '#000000')
  if (!parsed.isValid()) return { h: 0, s: 0, v: 0, a: 1 }
  const hsv = parsed.toHsv()
  return {
    h: hsv.h,
    s: hsv.s / 100,
    v: hsv.v / 100,
    a: hsv.a,
  }
}

const hsv = ref<HsvState>(parseColor(modelValue))

function clamp(value: number, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max)
}

function toColor(state: HsvState) {
  return colord({
    h: state.h,
    s: state.s * 100,
    v: state.v * 100,
    a: state.a,
  })
}

function formatColor(state: HsvState) {
  const color = toColor({ ...state, a: showAlpha ? state.a : 1 })
  if (colorFormat === 'rgb') return color.toRgbString()
  if (colorFormat === 'hsl') return color.toHslString()
  if (colorFormat === 'hsv') {
    const alpha = showAlpha ? state.a : 1
    const h = Math.round(state.h)
    const s = Math.round(state.s * 100)
    const v = Math.round(state.v * 100)
    return alpha < 1
      ? `hsva(${h}, ${s}%, ${v}%, ${Number(alpha.toFixed(3))})`
      : `hsv(${h}, ${s}%, ${v}%)`
  }
  return colord(color.toHex()).toHex()
}

const displayValue = computed(() => formatColor(hsv.value))
const currentColor = computed(() => toColor({ ...hsv.value, a: showAlpha ? hsv.value.a : 1 }).toHex())
const pureColor = computed(() => colord({ h: hsv.value.h, s: 100, v: 100, a: 1 }).toHex())
const inputText = ref('')
let lastEmitted: string | undefined

watch(displayValue, value => {
  if (value !== lastEmitted) {
    inputText.value = value
  }
}, { immediate: true })

watch(() => modelValue, value => {
  if (value === undefined) return
  if (value === lastEmitted) return
  const parsed = parseColor(value)
  if (parsed.s === 0 && hsv.value.h) parsed.h = hsv.value.h
  hsv.value = parsed
})

function emitColor() {
  const value = displayValue.value
  lastEmitted = value
  emit('update:modelValue', value)
  emit('change', value)
}

function updateState(partial: Partial<HsvState>) {
  if (disabled) return
  hsv.value = {
    ...hsv.value,
    ...partial,
  }
  emitColor()
}

function bindDrag(event: PointerEvent, onMove: (ev: PointerEvent) => void) {
  if (disabled || event.button !== 0) return
  event.preventDefault()
  const move = (moveEvent: PointerEvent) => {
    onMove(moveEvent)
  }
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

const svRef = useTemplateRef<HTMLElement>('sv')
const hueRef = useTemplateRef<HTMLElement>('hue')
const alphaRef = useTemplateRef<HTMLElement>('alpha')

function updateSv(clientX: number, clientY: number) {
  const el = svRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const s = clamp((clientX - rect.left) / Math.max(rect.width, 1))
  const v = 1 - clamp((clientY - rect.top) / Math.max(rect.height, 1))
  updateState({ s, v })
}

function onSvPointerDown(event: PointerEvent) {
  updateSv(event.clientX, event.clientY)
  bindDrag(event, moveEvent => updateSv(moveEvent.clientX, moveEvent.clientY))
}

function updateHue(clientX: number) {
  const el = hueRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const ratio = clamp((clientX - rect.left) / Math.max(rect.width, 1))
  updateState({ h: ratio * 360 })
}

function onHuePointerDown(event: PointerEvent) {
  updateHue(event.clientX)
  bindDrag(event, moveEvent => updateHue(moveEvent.clientX))
}

function updateAlpha(clientX: number) {
  const el = alphaRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const ratio = clamp((clientX - rect.left) / Math.max(rect.width, 1))
  updateState({ a: ratio })
}

function onAlphaPointerDown(event: PointerEvent) {
  updateAlpha(event.clientX)
  bindDrag(event, moveEvent => updateAlpha(moveEvent.clientX))
}

function onInput(event: Event) {
  inputText.value = (event.target as HTMLInputElement).value
  const value = inputText.value.trim()
  if (!value) return
  const parsed = colord(value)
  if (!parsed.isValid()) return
  const next = parsed.toHsv()
  hsv.value = {
    h: next.h,
    s: next.s / 100,
    v: next.v / 100,
    a: showAlpha ? next.a : 1,
  }
  emitColor()
}

function onInputBlur() {
  inputText.value = displayValue.value
}

function onAlphaInput(event: Event) {
  const raw = Number((event.target as HTMLInputElement).value)
  if (!Number.isFinite(raw)) return
  updateState({ a: clamp(raw / 100) })
}

function selectPredefine(value: string) {
  if (disabled) return
  const parsed = parseColor(value)
  hsv.value = parsed
  emitColor()
}

const inputRef = useTemplateRef<HTMLInputElement>('input')

defineExpose({
  color: computed(() => ({ ...hsv.value })),
  inputRef,
  update() {
    hsv.value = parseColor(modelValue)
  },
})
</script>

<template>
  <div
    :class="[
      'r-color-picker-panel',
      {
        'is-borderless': !border,
        'is-disabled': disabled,
      },
    ]"
  >
    <div
      ref="sv"
      class="r-color-picker-panel__sv"
      :style="{ backgroundColor: pureColor }"
      @pointerdown="onSvPointerDown"
    >
      <div
        class="r-color-picker-panel__sv-thumb"
        :style="{
          insetInlineStart: `${hsv.s * 100}%`,
          insetBlockStart: `${(1 - hsv.v) * 100}%`,
          backgroundColor: currentColor,
        }"
      ></div>
    </div>
    <div class="r-color-picker-panel__sliders">
      <div
        ref="hue"
        class="r-color-picker-panel__slider is-hue"
        @pointerdown="onHuePointerDown"
      >
        <div
          class="r-color-picker-panel__slider-thumb"
          :style="{ insetInlineStart: `${hsv.h / 360 * 100}%`, backgroundColor: pureColor }"
        ></div>
      </div>
      <div
        v-if="showAlpha"
        ref="alpha"
        class="r-color-picker-panel__slider is-alpha"
        :style="{ '--r-color-picker-panel-alpha-color': currentColor }"
        @pointerdown="onAlphaPointerDown"
      >
        <div
          class="r-color-picker-panel__slider-thumb"
          :style="{ insetInlineStart: `${hsv.a * 100}%`, backgroundColor: currentColor }"
        ></div>
      </div>
    </div>
    <div class="r-color-picker-panel__input-row">
      <input
        ref="input"
        v-model="inputText"
        class="r-color-picker-panel__input"
        :disabled="disabled"
        aria-label="Color value"
        spellcheck="false"
        autocomplete="off"
        @input="onInput"
        @blur="onInputBlur"
      >
      <input
        v-if="showAlpha"
        class="r-color-picker-panel__alpha-input"
        type="number"
        min="0"
        max="100"
        :value="Math.round(hsv.a * 100)"
        :disabled="disabled"
        aria-label="Alpha"
        @input="onAlphaInput"
      >
    </div>
    <div v-if="predefine?.length" class="r-color-picker-panel__predefine">
      <button
        v-for="color in predefine"
        :key="color"
        type="button"
        class="r-color-picker-panel__swatch"
        :style="{ backgroundColor: color }"
        :disabled="disabled"
        :title="color"
        :aria-label="color"
        @click="selectPredefine(color)"
      ></button>
    </div>
    <div v-if="$slots.footer" class="r-color-picker-panel__footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<style lang="scss">
@use '../common/_reset';

.r-color-picker-panel {
  --r-color-picker-panel-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  inline-size: var(--r-color-picker-panel-width);
  padding: 12px;
  border: var(--r-common-stroke-width) solid var(--r-common-color);
  background: var(--r-common-background-color);
  user-select: none;
  &.is-borderless {
    border-color: transparent;
  }
  &.is-disabled {
    opacity: 0.6;
    pointer-events: none;
  }
  &__sv {
    position: relative;
    block-size: 180px;
    background-image: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent);
    cursor: crosshair;
  }
  &__sv-thumb {
    position: absolute;
    box-sizing: border-box;
    block-size: 12px;
    inline-size: 12px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 2px rgb(0 0 0 / 60%);
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  &__sliders {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  &__slider {
    position: relative;
    block-size: 12px;
    border-radius: 6px;
    cursor: pointer;
    &.is-hue {
      background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);
    }
    &.is-alpha {
      background:
        linear-gradient(to right, transparent, var(--r-color-picker-panel-alpha-color)),
        repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 50% / 10px 10px;
    }
  }
  &__slider-thumb {
    position: absolute;
    inset-block-start: 50%;
    box-sizing: border-box;
    block-size: 14px;
    inline-size: 14px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 2px rgb(0 0 0 / 60%);
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  &__input-row {
    display: flex;
    gap: 8px;
  }
  &__input,
  &__alpha-input {
    @include reset.input;
    box-sizing: border-box;
    block-size: 28px;
    padding-inline: 8px;
    border: var(--r-common-stroke-width) solid var(--r-common-color);
    color: var(--r-common-color);
    font: inherit;
    background: transparent;
  }
  &__input {
    flex: 1;
    min-inline-size: 0;
  }
  &__alpha-input {
    inline-size: 64px;
  }
  &__predefine {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  &__swatch {
    @include reset.button;
    block-size: 20px;
    inline-size: 20px;
    border: var(--r-common-stroke-width) solid var(--r-common-color);
    cursor: pointer;
  }
  &__footer {
    padding-block-start: 4px;
  }
}
</style>
