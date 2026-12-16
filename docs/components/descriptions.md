# Descriptions

Display multiple fields in a list.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RDescriptions, RDescriptionsItem } from '@herouu/roughness'
</script>

<template>
  <RDescriptions title="User" border>
    <RDescriptionsItem label="Name">Alice</RDescriptionsItem>
    <RDescriptionsItem label="Role">Admin</RDescriptionsItem>
  </RDescriptions>
</template>
```

</RDetails>

## Usage

<RUsage file="src/descriptions/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/descriptions/descriptions-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

