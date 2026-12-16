# Config Provider

Provide global configuration to components.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RConfigProvider } from '@herouu/roughness'
</script>

<template>
  <RConfigProvider size="small">
    <RButton>Button</RButton>
  </RConfigProvider>
</template>
```

</RDetails>

## Usage

<RUsage file="src/config-provider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

