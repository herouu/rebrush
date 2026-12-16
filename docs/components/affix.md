# Affix

Fixes content to a specific area of the page.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAffix, RButton } from '@herouu/roughness'
</script>

<template>
  <RAffix :offset="80">
    <RButton color="primary">Affixed</RButton>
  </RAffix>
</template>
```

</RDetails>

## Usage

<RUsage file="src/affix/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

