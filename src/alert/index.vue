<script lang="ts" setup>
import '../common/style.scss'
import { X } from 'lucide'
import { computed } from 'vue'
import RBox from '../box/index.vue'
import RIcon from '../icon/index.vue'

defineOptions({ name: 'RAlert' })

const {
  closable = false,
  color,
  title,
  type,
  tag = 'div',
} = defineProps<{
  /** Whether the alert can be closed. */
  closable?: boolean,
  /** Title of the alert. */
  title?: string,
  /** @deprecated use color */
  type?: 'primary' | 'info' | 'success' | 'warning' | 'error' | 'comment',
  /**
   * HTML tag for rendering the alert.
   * @default 'div'
   */
  tag?: string,
  color?: 'primary' | 'info' | 'success' | 'warning' | 'error' | 'comment' | (string & {}),
}>()

const emit = defineEmits<{ (event: 'close', value: MouseEvent): void }>()
defineSlots<{ title?: (props: {}) => any, default?: (props: {}) => any }>()
const resolvedColor = computed(() => color ?? type)
function close(event: MouseEvent) { emit('close', event) }
</script>

<defs lang="json">
{
  "graphicsSelectors": [
    { "name": "alert", "description": "Box of the alert." }
  ]
}
</defs>

<template>
  <RBox :tag="tag" graphics-selector="alert" :class="['r-alert', resolvedColor]" role="alert">
    <div class="r-alert__inner">
      <div class="r-alert__content">
        <strong v-if="title || $slots.title" class="r-alert__title"><slot name="title">{{ title }}</slot></strong>
        <div v-if="$slots.default" class="r-alert__description"><slot></slot></div>
      </div>
      <button v-if="closable" type="button" class="r-alert__close" aria-label="Close" @click="close">
        <RIcon :icon="X" />
      </button>
    </div>
  </RBox>
</template>

<style lang="scss">
@use '../common/_reset';
.r-alert {
  --R-alert-color: var(--r-alert-color, var(--r-element-color));
  --r-box-border-color: var(--R-alert-color);
  color: var(--R-alert-color);
  display: block;
}
.r-alert__inner { display: flex; align-items: flex-start; gap: 8px; }
.r-alert__content { flex: 1 1 auto; min-width: 0; }
.r-alert__title { display: block; }
.r-alert__description { margin-block-start: 4px; }
.r-alert__close { @include reset.button; display: inline-flex; color: inherit; cursor: pointer; margin-inline-start: auto; }
</style>
