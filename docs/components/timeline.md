# Timeline

Display a series of events.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTimeline, RTimelineItem } from '@herouu/roughness'
</script>

<template>
  <RTimeline>
    <RTimelineItem timestamp="2026-01-01">Created</RTimelineItem>
    <RTimelineItem timestamp="2026-01-02" type="success">Done</RTimelineItem>
  </RTimeline>
</template>
```

</RDetails>

## Usage

<RUsage file="src/timeline/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/timeline/timeline-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

