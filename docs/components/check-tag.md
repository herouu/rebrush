# Check Tag

Selectable tags.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCheckTag } from '@herouucn/roughness'
import { ref } from 'vue'

const checked = ref(false)
</script>

<template>
  <RCheckTag v-model:checked="checked">Tag</RCheckTag>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/check-tag/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/check-tag/check-tag-group.vue" headingDepth="3"></include>
</Markdown>
