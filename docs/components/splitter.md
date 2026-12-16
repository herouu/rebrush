# Splitter

Divide resizable panels.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSplitter, RSplitterPanel } from '@herouu/roughness'
</script>

<template>
  <RSplitter style="height: 160px">
    <RSplitterPanel>Left</RSplitterPanel>
    <RSplitterPanel>Right</RSplitterPanel>
  </RSplitter>
</template>
```

</RDetails>

## Usage

<RUsage file="src/splitter/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/splitter/splitter-panel.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

