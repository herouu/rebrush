# Page Header

Header for page titles and navigation.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RPageHeader } from '@herouu/roughness'
</script>

<template>
  <RPageHeader title="Page Title" content="Page description" />
</template>
```

</RDetails>

## Usage

<RUsage file="src/page-header/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

