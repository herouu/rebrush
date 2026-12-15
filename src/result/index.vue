<script lang="ts" setup>
import '../common/style.scss'
import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide'
import { computed } from 'vue'
import RIcon from '../icon/index.vue'
import RSpace from '../space/index.vue'
import RText from '../text/index.vue'

defineOptions({ name: 'RResult' })

const {
  icon = 'info',
  subTitle,
  title,
} = defineProps<{
  /** Icon type. */
  icon?: 'success' | 'warning' | 'info' | 'error',
  /** Sub title. */
  subTitle?: string,
  /** Title. */
  title?: string,
}>()

defineSlots<{
  icon?: (props: {}) => any,
  title?: (props: {}) => any,
  'sub-title'?: (props: {}) => any,
  extra?: (props: {}) => any,
  default?: (props: {}) => any,
}>()

const iconComponent = computed(() => {
  switch (icon) {
    case 'success': return CircleCheck
    case 'warning': return TriangleAlert
    case 'error': return CircleX
    default: return Info
  }
})
</script>

<template>
  <RSpace vertical align="center" class="r-result" :class="[`is-${icon}`]">
    <div class="r-result__icon">
      <slot name="icon"><RIcon :icon="iconComponent" /></slot>
    </div>
    <RText v-if="title || $slots.title" tag="div" size="large" class="r-result__title">
      <slot name="title">{{ title }}</slot>
    </RText>
    <div v-if="subTitle || $slots['sub-title']" class="r-result__subtitle">
      <slot name="sub-title">{{ subTitle }}</slot>
    </div>
    <div v-if="$slots.extra" class="r-result__extra"><slot name="extra"></slot></div>
    <div v-if="$slots.default" class="r-result__body"><slot></slot></div>
  </RSpace>
</template>

<style lang="scss">
.r-result { padding: calc(var(--r-common-box-padding-block) * 2); text-align: center; }
.r-result__icon { --r-icon-size: 48px; color: var(--r-element-color); }
.r-result.is-success .r-result__icon { color: var(--r-common-success-color); }
.r-result.is-warning .r-result__icon { color: var(--r-common-warning-color); }
.r-result.is-error .r-result__icon { color: var(--r-common-error-color); }
.r-result.is-info .r-result__icon { color: var(--r-common-info-color); }
.r-result__title { margin-block-start: 8px; font-weight: bold; }
.r-result__subtitle { margin-block-start: 4px; opacity: 0.8; }
.r-result__extra { margin-block-start: 16px; }
.r-result__body { margin-block-start: 16px; width: 100%; }
</style>
