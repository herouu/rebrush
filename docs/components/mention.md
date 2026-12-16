# Mention

Mention input for selecting from suggestions.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RMention } from '@herouu/roughness'
import { ref } from 'vue'

const content = ref('')
</script>

<template>
  <RMention v-model="content" :options="['alice', 'bob']" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/mention/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

