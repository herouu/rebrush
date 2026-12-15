# Result

Used to give feedback on the result of an operation.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RResult } from '@herouucn/roughness'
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

### Props

<Markdown>
<include src="../../src/result/index.vue" headingDepth="3"></include>
</Markdown>
