<script lang="ts" setup>
import { RListRenderer, RTable, RTableColumn, useList } from '../../../src'
import type { PropData } from './context'
import { propsInjection } from './context'
import { useDocsI18n } from './i18n'

defineOptions({
  name: 'RGraphicsSelectorsTable',
})

defineSlots<{
  name?: (props: {}) => any,
  description?: (props: {}) => any,
  default?: (props: {}) => any,
}>()

const props = useList(propsInjection)

const { t } = useDocsI18n()
</script>

<template>
  <div class="r-graphics-selector-table">
    <RTable :rows="props">
      <RTableColumn name="name">
        <template #header>{{ t('选择器', 'Selector') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as PropData).slots.name"
            v-if="(row as PropData).slots.name"
          ></component>
          <slot v-else name="name" :value="(row as PropData).name">{{ (row as PropData).name }}</slot>
        </template>
      </RTableColumn>
      <RTableColumn name="description">
        <template #header>{{ t('说明', 'Description') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as PropData).slots.default"
            v-if="(row as PropData).slots.default"
          ></component>
          <slot v-else name="description"></slot>
        </template>
      </RTableColumn>
      <RListRenderer include="RGraphicsSelector">
        <slot></slot>
      </RListRenderer>
    </RTable>
  </div>
</template>

<style lang="scss" scoped>
.r-graphics-selector-table {
  overflow: auto;
  .r-table {
    min-width: 100%;
  }
}
</style>
