# Notification

Show global notification messages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RNotificationProvider, useNotification } from '@herouucn/roughness'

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

<Markdown>
<include src="../../src/notification/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/notification/notification-provider.vue" headingDepth="3"></include>
</Markdown>
