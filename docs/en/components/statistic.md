# Statistic

Display numerical values.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RStatistic } from '@herouu/rebrush'
</script>

<template>
  <RStatistic title="Active Users" :value="1234" thousand-separator />
</template>
```

</RDetails>

## Usage

<RUsage file="src/statistic/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

For countdown values, see [Countdown](/en/components/countdown).

