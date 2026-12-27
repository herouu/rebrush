<script lang="ts" setup>
import { RSelectV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref<number>()
const options = Array.from({ length: 1000 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: index + 1,
}))
</script>

# Virtualized Select

A select component that virtualizes long option lists.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSelectV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref()
const options = Array.from({ length: 1000 }, (_, index) => ({
  label: `Option ${index + 1}`,
  value: index + 1,
}))
</script>

<template>
  <RSelectV2
    v-model="value"
    :options="options"
    filterable
    clearable
    placeholder="Select an option"
  />
</template>
```

</RDetails>

<RSelectV2
  v-model="value"
  :options="options"
  filterable
  clearable
  placeholder="Select an option"
/>

<p>Selected value: {{ value }}</p>

## Usage

<RUsage file="src/select-v2/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
