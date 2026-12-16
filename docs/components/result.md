# Result

Used to give feedback on the result of an operation.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RResult } from '@herouu/roughness'
</script>

<template>
  <RResult icon="success" title="Success" sub-title="Your request has been processed.">
    <template #extra>
      <RButton color="primary">Back</RButton>
    </template>
  </RResult>
</template>
```

</RDetails>

<RResult icon="success" title="Success" sub-title="Your request has been processed." />

## Usage

<RUsage file="src/result/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

