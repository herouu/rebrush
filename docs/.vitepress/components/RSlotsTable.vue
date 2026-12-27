<script lang="ts" setup>
import { RListRenderer, RTable, RTableColumn, useList } from '../../../src'
import type { SlotData } from './context'
import { slotsInjection } from './context'
import { useDocsI18n } from './i18n'

defineOptions({
  name: 'RSlotsTable',
})

defineSlots<{
  name?: (props: {}) => any,
  type?: (props: {}) => any,
  description?: (props: {}) => any,
  default?: (props: {}) => any,
}>()

const slots = useList(slotsInjection)

const { t } = useDocsI18n()
</script>

<template>
  <div class="r-slots-table">
    <RTable :rows="slots">
      <RTableColumn name="name">
        <template #header>{{ t('插槽', 'Slot') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as SlotData).slots.name"
            v-if="(row as SlotData).slots.name"
          ></component>
          <slot v-else name="name" :value="(row as SlotData).name">{{ (row as SlotData).name }}</slot>
        </template>
      </RTableColumn>
      <RTableColumn name="type">
        <template #header>{{ t('参数', 'Props') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as SlotData).slots.type"
            v-if="(row as SlotData).slots.type"
          ></component>
          <slot v-else name="type"></slot>
        </template>
      </RTableColumn>
      <RTableColumn name="description">
        <template #header>{{ t('说明', 'Description') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as SlotData).slots.default"
            v-if="(row as SlotData).slots.default"
          ></component>
          <slot v-else name="description"></slot>
        </template>
      </RTableColumn>
      <RListRenderer include="RSlot">
        <slot></slot>
      </RListRenderer>
    </RTable>
  </div>
</template>

<style lang="scss" scoped>
.r-slots-table {
  overflow: auto;
  .r-table {
    min-width: 100%;
  }
}
</style>
