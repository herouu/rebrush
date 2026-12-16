# Alert

Tells you something important.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAlert, RSpace } from '@herouu/roughness'
</script>

<template>
  <RSpace vertical>
    <RAlert title="Primary" color="primary">A rough alert message.</RAlert>
    <RAlert title="Success" color="success" closable>Operation completed.</RAlert>
    <RAlert title="Warning" color="warning">Be careful.</RAlert>
    <RAlert title="Error" color="error">Something went wrong.</RAlert>
  </RSpace>
</template>
```

</RDetails>

<RSpace vertical>
  <RAlert title="Primary" color="primary">A rough alert message.</RAlert>
  <RAlert title="Success" color="success">Operation completed.</RAlert>
  <RAlert title="Warning" color="warning">Be careful.</RAlert>
  <RAlert title="Error" color="error">Something went wrong.</RAlert>
</RSpace>

## Usage

<RUsage file="src/alert/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

