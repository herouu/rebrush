# Popconfirm

A simple confirmation popup.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RPopconfirm } from '@herouucn/roughness'
</script>

<template>
  <RPopconfirm title="Delete this item?">
    <template #reference>
      <RButton>Delete</RButton>
    </template>
  </RPopconfirm>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/popconfirm/index.vue" headingDepth="3"></include>
</Markdown>
