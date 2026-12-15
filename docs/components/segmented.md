# Segmented

Select one option from a segmented control.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSegmented } from '@herouucn/roughness'
import { ref } from 'vue'

const value = ref('a')
</script>

<template>
  <RSegmented v-model="value" :options="['a', 'b', 'c']" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/segmented/index.vue" headingDepth="3"></include>
</Markdown>
