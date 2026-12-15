# Mention

Mention input for selecting from suggestions.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RMention } from '@herouucn/roughness'
import { ref } from 'vue'

const content = ref('')
</script>

<template>
  <RMention v-model="content" :options="['alice', 'bob']" />
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/mention/index.vue" headingDepth="3"></include>
</Markdown>
