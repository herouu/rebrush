# Anchor

Hyperlinks to scroll on one page.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAnchor, RAnchorLink } from '@herouu/roughness'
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

<RUsage file="src/anchor/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/anchor/anchor-link.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

