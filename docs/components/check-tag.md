# Check Tag

Selectable tags.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCheckTag } from '@herouu/roughness'
import { ref } from 'vue'

const checked = ref(false)
</script>

<template>
  <RCheckTag v-model:checked="checked">Tag</RCheckTag>
</template>
```

</RDetails>

## Usage

<RUsage file="src/check-tag/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/check-tag/check-tag-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

