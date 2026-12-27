<script lang="ts" setup>
import { RScrollbar } from '@herouu/rebrush'
</script>

# Scrollbar

Used to replace the browser's native scrollbar.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RScrollbar } from '@herouu/rebrush'
</script>

<template>
  <RScrollbar height="200px">
    <div
      v-for="item in 20"
      :key="item"
      style="height: 40px; margin: 4px; display: flex; align-items: center; justify-content: center"
    >
      Item {{ item }}
    </div>
  </RScrollbar>
</template>
```

</RDetails>

<RScrollbar height="200px">
  <div
    v-for="item in 20"
    :key="item"
    style="height: 40px; margin: 4px; display: flex; align-items: center; justify-content: center"
  >
    Item {{ item }}
  </div>
</RScrollbar>

## Usage

<RUsage file="src/scrollbar/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
