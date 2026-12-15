# Descriptions

Display multiple fields in a list.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RDescriptions, RDescriptionsItem } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/descriptions/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/descriptions/descriptions-item.vue" headingDepth="3"></include>
</Markdown>
