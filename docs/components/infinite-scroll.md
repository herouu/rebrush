<script lang="ts" setup>
import { vInfiniteScroll } from '@herouu/rebrush'
import { ref } from 'vue'

const count = ref(20)

function load() {
  count.value += 5
}
</script>

# Infinite Scroll

Load more data when scrolling to the bottom of a scrollable container.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { vInfiniteScroll } from '@herouu/rebrush'
import { ref } from 'vue'

const count = ref(20)

function load() {
  count.value += 5
}
</script>

<template>
  <div style="height: 200px; overflow: auto; border: 1px solid currentColor">
    <div v-infinite-scroll="load" :infinite-scroll-distance="20">
      <div
        v-for="item in count"
        :key="item"
        style="height: 36px; display: flex; align-items: center; justify-content: center"
      >
        Item {{ item }}
      </div>
    </div>
  </div>
</template>
```

</RDetails>

<div style="height: 200px; overflow: auto; border: 1px solid currentColor">
  <div v-infinite-scroll="load" :infinite-scroll-distance="20">
    <div
      v-for="item in count"
      :key="item"
      style="height: 36px; display: flex; align-items: center; justify-content: center"
    >
      Item {{ item }}
    </div>
  </div>
</div>

## Directive

| Attribute | Description | Type | Default |
| --- | --- | --- | --- |
| `v-infinite-scroll` | Load more data when reaching the bottom. | `Function` | — |
| `infinite-scroll-disabled` | Whether loading is disabled. | `boolean` | `false` |
| `infinite-scroll-delay` | Throttle delay in milliseconds. | `number` | `200` |
| `infinite-scroll-distance` | Distance from the bottom in pixels that triggers loading. | `number` | `0` |
| `infinite-scroll-immediate` | Load immediately when the content does not fill the container. | `boolean` | `true` |
