<script lang="ts" setup>
import '../common/style.scss'
import { ChevronLeft } from 'lucide'
import RIcon from '../icon/index.vue'

defineOptions({
  name: 'RPageHeader',
})

const {
  back = true,
  content,
  title,
} = defineProps<{
  /** Whether to display the back button. */
  back?: boolean,
  /** Content of the page header. */
  content?: string,
  /** Title of the page header. */
  title?: string,
}>()

const emit = defineEmits<{
  /** Callback function triggered when the back button is clicked. */
  (event: 'back', value: MouseEvent): void,
}>()

defineSlots<{
  /** Main extra content of the header. */
  default?: (props: {}) => any,
  /** Breadcrumb content above the title. */
  breadcrumb?: (props: {}) => any,
  /** Content below the title. */
  content?: (props: {}) => any,
  /** Extra content on the right. */
  extra?: (props: {}) => any,
  /** Title of the page header. */
  title?: (props: {}) => any,
}>()

function onBack(event: MouseEvent) {
  emit('back', event)
}
</script>

<template>
  <header class="r-page-header">
    <div v-if="$slots.breadcrumb" class="r-page-header__breadcrumb">
      <slot name="breadcrumb"></slot>
    </div>
    <div class="r-page-header__main">
      <button v-if="back" type="button" class="r-page-header__back" aria-label="Back" @click="onBack">
        <RIcon :icon="ChevronLeft" />
      </button>
      <div class="r-page-header__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="r-page-header__extra">
        <slot name="extra"></slot>
      </div>
    </div>
    <div v-if="content || $slots.content || $slots.default" class="r-page-header__content">
      <slot name="content">{{ content }}</slot>
      <slot></slot>
    </div>
  </header>
</template>

<style lang="scss">
@use '../common/_reset';

.r-page-header {
  &__breadcrumb {
    font-size: var(--r-common-small-font-size);
    opacity: 0.8;
  }
  &__main {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  &__back {
    @include reset.button;
    display: inline-flex;
    cursor: pointer;
    color: inherit;
  }
  &__title {
    font-size: var(--r-common-large-font-size);
    font-weight: bold;
  }
  &__extra {
    margin-inline-start: auto;
  }
  &__content {
    margin-block-start: 4px;
    padding-inline-start: 28px;
    opacity: 0.9;
  }
}
</style>
