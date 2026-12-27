<script lang="ts" setup>
import { RListRenderer, RTable, RTableColumn, useList } from '../../../src'
import type { PropData } from './context'
import { propsInjection } from './context'
import { useDocsI18n } from './i18n'

defineOptions({
  name: 'RPropsTable',
})

defineSlots<{
  name?: (props: {}) => any,
  type?: (props: {}) => any,
  'default-value'?: (props: {}) => any,
  description?: (props: {}) => any,
  default?: (props: {}) => any,
}>()

const props = useList(propsInjection)

const { t } = useDocsI18n()
</script>

<template>
  <div class="r-props-table">
    <RTable :rows="props">
      <RTableColumn name="name">
        <template #header>{{ t('名称', 'Name') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as PropData).slots.name"
            v-if="(row as PropData).slots.name"
          ></component>
          <slot v-else name="name" :value="(row as PropData).name">{{ (row as PropData).name }}</slot>
        </template>
      </RTableColumn>
      <RTableColumn name="type">
        <template #header>{{ t('类型', 'Type') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as PropData).slots.type"
            v-if="(row as PropData).slots.type"
          ></component>
          <slot v-else name="type"></slot>
        </template>
      </RTableColumn>
      <RTableColumn name="default-value">
        <template #header>{{ t('默认值', 'Default') }}</template>
        <template #default="{ row }">
          <component
            :is="(row as PropData).slots['default-value']"
            v-if="(row as PropData).slots['default-value']"
          ></component>
          <slot v-else name="default-value"></slot>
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
      <RListRenderer include="RProp">
        <slot></slot>
      </RListRenderer>
    </RTable>
  </div>
</template>

<style lang="scss" scoped>
.r-props-table {
  overflow: auto;
  .r-table {
    min-width: 100%;
  }
}
</style>
