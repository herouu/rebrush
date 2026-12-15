# Autocomplete

Input with suggestion dropdown.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAutocomplete } from '@herouucn/roughness'
import { ref } from 'vue'

const keyword = ref('')
</script>

<template>
  <RAutocomplete v-model="keyword" :options="['Vue', 'React', 'Vite']" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/autocomplete/index.vue" headingDepth="3"></include>
</Markdown>
