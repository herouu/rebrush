# Theme Provider

Provide a theme to a part of the page.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RSpace, RThemeProvider } from '@herouu/roughness'
</script>

<template>
  <RThemeProvider theme="paper" style="padding: 16px">
    <RSpace>
      <RButton filled color="primary">Paper</RButton>
      <RButton>Outlined</RButton>
    </RSpace>
  </RThemeProvider>
</template>
```

</RDetails>

## Usage

<RUsage file="src/theme-provider/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
