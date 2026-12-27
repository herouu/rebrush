# 时间线

展示一系列事件。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RTimeline, RTimelineItem } from '@herouu/rebrush'
</script>

<template>
  <RTimeline>
    <RTimelineItem timestamp="2026-01-01">Created</RTimelineItem>
    <RTimelineItem timestamp="2026-01-02" type="success">Done</RTimelineItem>
  </RTimeline>
</template>
```

</RDetails>

## 用法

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

