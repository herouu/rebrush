# Anchor

Hyperlinks to scroll on one page.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAnchor, RAnchorLink } from '@herouucn/roughness'
</script>

<template>
  <RAnchor>
    <RAnchorLink href="#section-1" title="Section 1" />
    <RAnchorLink href="#section-2" title="Section 2" />
  </RAnchor>
</template>
```

</RDetails>

## Usage

<Markdown>
<include src="../../src/anchor/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/anchor/anchor-link.vue" headingDepth="3"></include>
</Markdown>
