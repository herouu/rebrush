<script lang="ts" setup>
import '../common/style.scss'
import { reactive } from 'vue'
import { provide } from 'vue'
import RNotification from './index.vue'
import type { NotificationItemData } from './utils'
import { itemsInjection } from './utils'

defineOptions({
  name: 'RNotificationProvider',
})

defineSlots<{
  /** Context scope of the provider. */
  default?: (props: {}) => any,
}>()

const items = reactive<NotificationItemData[]>([])

function toggle(open: boolean, id: NotificationItemData['id']) {
  if (!open) {
    const index = items.findIndex(item => item.id === id)
    if (index !== -1) {
      items.splice(index, 1)
    }
  }
}

provide(itemsInjection, items)
</script>

<template>
  <slot></slot>
  <div class="r-notification-provider" role="region" aria-label="Notifications">
    <RNotification
      v-for="item in items"
      :key="item.id"
      v-bind="item.props"
      @update:open="toggle($event, item.id)"
    >
      <template v-if="item.slots.title" #title>
        <component :is="item.slots.title"></component>
      </template>
      <component :is="item.slots.default"></component>
    </RNotification>
  </div>
</template>

<style lang="scss">
.r-notification-provider {
  position: fixed;
  z-index: 2100;
  inset-block-start: 16px;
  inset-inline-end: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  pointer-events: none;
}
</style>
