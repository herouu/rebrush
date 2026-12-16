# Steps

Guide users through a sequence of steps.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RStep, RSteps } from '@herouu/roughness'
</script>

<template>
  <RSteps :active="0">
    <RStep title="One" />
    <RStep title="Two" />
  </RSteps>
</template>
```

</RDetails>

## Usage

<RUsage file="src/steps/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/steps/step.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

