<script lang="ts" setup>
import { RTreeV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const checked = ref<string[]>([])
const data = [
  {
    key: '1',
    label: 'Level one 1',
    children: [
      { key: '1-1', label: 'Level two 1-1' },
      {
        key: '1-2',
        label: 'Level two 1-2',
        children: [
          { key: '1-2-1', label: 'Level three 1-2-1' },
          { key: '1-2-2', label: 'Level three 1-2-2' },
        ],
      },
    ],
  },
  {
    key: '2',
    label: 'Level one 2',
    children: [
      { key: '2-1', label: 'Level two 2-1' },
    ],
  },
]
</script>

# Virtualized Tree

A tree component that virtualizes nodes for large hierarchical datasets.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTreeV2 } from '@herouu/rebrush'
import { ref } from 'vue'

const checked = ref([])
const data = [
  {
    key: '1',
    label: 'Level one 1',
    children: [
      { key: '1-1', label: 'Level two 1-1' },
      {
        key: '1-2',
        label: 'Level two 1-2',
        children: [
          { key: '1-2-1', label: 'Level three 1-2-1' },
          { key: '1-2-2', label: 'Level three 1-2-2' },
        ],
      },
    ],
  },
  {
    key: '2',
    label: 'Level one 2',
    children: [
      { key: '2-1', label: 'Level two 2-1' },
    ],
  },
]
</script>

<template>
  <RTreeV2
    v-model="checked"
    :data="data"
    :default-expanded-keys="['1', '1-2']"
    show-checkbox
    :height="240"
  />
</template>
```

</RDetails>

<RTreeV2
  v-model="checked"
  :data="data"
  :default-expanded-keys="['1', '1-2']"
  show-checkbox
  :height="240"
/>

<p>Checked keys: {{ checked.join(', ') }}</p>

## Usage

<RUsage file="src/tree-v2/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
