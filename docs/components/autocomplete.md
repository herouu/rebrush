# Autocomplete

Input with suggestion dropdown.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAutocomplete } from '@herouu/roughness'
import { ref } from 'vue'

const keyword = ref('')
</script>

<template>
  <RAutocomplete v-model="keyword" :options="['Vue', 'React', 'Vite']" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/autocomplete/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

