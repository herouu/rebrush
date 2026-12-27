<script lang="ts" setup>
import { RTableV2 } from '@herouu/rebrush'

const columns = [
  { key: 'id', dataKey: 'id', title: 'ID', width: 90 },
  { key: 'name', dataKey: 'name', title: 'Name', width: 200 },
  { key: 'role', dataKey: 'role', title: 'Role', width: 200 },
]
const data = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  role: index % 2 ? 'Admin' : 'Member',
}))
</script>

# Virtualized Table

A table component that virtualizes rows for large datasets.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RTableV2 } from '@herouu/rebrush'

const columns = [
  { key: 'id', dataKey: 'id', title: 'ID', width: 90 },
  { key: 'name', dataKey: 'name', title: 'Name', width: 200 },
  { key: 'role', dataKey: 'role', title: 'Role', width: 200 },
]
const data = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  name: `User ${index + 1}`,
  role: index % 2 ? 'Admin' : 'Member',
}))
</script>

<template>
  <RTableV2
    :columns="columns"
    :data="data"
    :width="490"
    :height="300"
    :row-height="40"
    :header-height="36"
  />
</template>
```

</RDetails>

<RTableV2
  :columns="columns"
  :data="data"
  :width="490"
  :height="300"
  :row-height="40"
  :header-height="36"
/>

## Usage

<RUsage file="src/table-v2/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
