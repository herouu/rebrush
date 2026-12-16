# Collapse

Collapse or expand content.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCollapse, RCollapseItem } from '@herouu/roughness'
import { ref } from 'vue'

const active = ref('one')
</script>

<template>
  <RCollapse v-model="active">
    <RCollapseItem name="one" title="First">Content one</RCollapseItem>
    <RCollapseItem name="two" title="Second">Content two</RCollapseItem>
  </RCollapse>
</template>
```

</RDetails>

## Usage

<RUsage file="src/collapse/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/collapse/collapse-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

