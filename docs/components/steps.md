# Steps

Guide users through a sequence of steps.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RStep, RSteps } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/steps/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/steps/step.vue" headingDepth="3"></include>
</Markdown>
