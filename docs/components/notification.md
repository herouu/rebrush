# 通知

显示全局通知消息。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RNotificationProvider, useNotification } from '@herouu/rebrush'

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

## 用法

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

