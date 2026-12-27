<script lang="ts" setup>
import { RCountdown } from '@herouu/rebrush'

const deadline = Date.now() + 1000 * 60 * 60
const days = Date.now() + 1000 * 60 * 60 * 24 * 2
</script>

# Countdown

Display a countdown to a target time. The component is documented together with [Statistic](/en/components/statistic) in Element Plus.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCountdown } from '@herouu/rebrush'

const deadline = Date.now() + 1000 * 60 * 60
const days = Date.now() + 1000 * 60 * 60 * 24 * 2
</script>

<template>
  <RCountdown title="Start to grab" :value="deadline" />
  <RCountdown title="Remaining time" format="DD [days] HH:mm:ss" :value="days" />
</template>
```

</RDetails>

<RCountdown title="Start to grab" :value="deadline" />
<RCountdown title="Remaining time" format="DD [days] HH:mm:ss" :value="days" />

## Usage

<RUsage file="src/countdown/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
