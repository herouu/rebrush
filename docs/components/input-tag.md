# Input Tag

Input tags for adding multiple values.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RInputTag } from '@herouu/roughness'
import { ref } from 'vue'

const tags = ref<string[]>([])
</script>

<template>
  <RInputTag v-model="tags" placeholder="Add a tag" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/input-tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

