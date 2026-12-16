# Input Number

Input numerical values with a customizable range.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RInputNumber } from '@herouu/roughness'
import { ref } from 'vue'

const value = ref(1)
</script>

<template>
  <RInputNumber v-model="value" :min="0" :max="10" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/input-number/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

