<script lang="ts" setup>
import { RListRenderer, RTable, RTableColumn, useList } from '../../../src'
import type { EventData } from './context'
import { eventsInjection } from './context'
import { useDocsI18n } from './i18n'

defineOptions({
  name: 'REventsTable',
})

defineSlots<{
  name?: (props: {}) => any,
  type?: (props: {}) => any,
  description?: (props: {}) => any,
  default?: (props: {}) => any,
}>()

const events = useList(eventsInjection)

const { t } = useDocsI18n()
</script>

<template>
  <div class="r-events-table">
    <RTable :rows="events">
      <RTableColumn name="name">
        <template #header>{{ t('事件', 'Event') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as EventData).slots.name"
            v-if="(row as EventData).slots.name"
          ></component>
          <slot v-else name="name" :value="(row as EventData).name">{{ (row as EventData).name }}</slot>
        </template>
      </RTableColumn>
      <RTableColumn name="type">
        <template #header>{{ t('参数', 'Payload') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as EventData).slots.type"
            v-if="(row as EventData).slots.type"
          ></component>
          <slot v-else name="type"></slot>
        </template>
      </RTableColumn>
      <RTableColumn name="description">
        <template #header>{{ t('说明', 'Description') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as EventData).slots.default"
            v-if="(row as EventData).slots.default"
          ></component>
          <slot v-else name="description"></slot>
        </template>
      </RTableColumn>
      <RListRenderer include="REvent">
        <slot></slot>
      </RListRenderer>
    </RTable>
  </div>
</template>

<style lang="scss" scoped>
.r-events-table {
  overflow: auto;
  .r-table {
    min-width: 100%;
  }
}
</style>
