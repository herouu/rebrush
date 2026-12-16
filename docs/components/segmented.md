# Segmented

Select one option from a segmented control.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSegmented } from '@herouu/roughness'
import { ref } from 'vue'

const value = ref('a')
</script>

<template>
  <RSegmented v-model="value" :options="['a', 'b', 'c']" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/segmented/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

