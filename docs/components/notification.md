# Notification

Show global notification messages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RNotificationProvider, useNotification } from '@herouu/roughness'

const notify = useNotification()

function onClick() {
  notify('Hello')
}
</script>

<template>
  <RNotificationProvider>
    <RButton color="primary" @click="onClick">Notify</RButton>
  </RNotificationProvider>
</template>
```

</RDetails>

## Usage

<RUsage file="src/notification/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/notification/notification-provider.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

