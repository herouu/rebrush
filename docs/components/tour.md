# Tour

Guide users through a product.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTour, RTourStep } from '@herouu/roughness'
</script>

<template>
  <RTour>
    <RTourStep target="#app" title="Welcome" description="Start here." />
  </RTour>
</template>
```

</RDetails>

## Usage

<RUsage file="src/tour/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/tour/tour-step.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

