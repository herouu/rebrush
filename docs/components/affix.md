# Affix

Fixes content to a specific area of the page.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAffix, RButton } from '@herouucn/roughness'
</script>

<template>
  <RAffix :offset="80">
    <RButton color="primary">Affixed</RButton>
  </RAffix>
</template>
```

</RDetails>

## Usage

### Props

<Markdown>
<include src="../../src/affix/index.vue" headingDepth="3"></include>
</Markdown>
