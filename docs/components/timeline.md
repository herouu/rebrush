# Timeline

Display a series of events.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTimeline, RTimelineItem } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/timeline/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/timeline/timeline-item.vue" headingDepth="3"></include>
</Markdown>
