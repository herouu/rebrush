<script lang="ts" setup>
import { RSpace, RTimeSelect } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref('')
const startTime = ref('')
const endTime = ref('')
</script>

# Time Select

Use Time Select for fixed time options.

## Example

### Basic

::: details Show Code

```vue
<script lang="ts" setup>
import { RTimeSelect } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <RTimeSelect
    v-model="value"
    start="08:30"
    step="00:15"
    end="18:30"
    placeholder="Select time"
  />
</template>
```

:::

<RTimeSelect
  v-model="value"
  start="08:30"
  step="00:15"
  end="18:30"
  placeholder="Select time"
/>

### Time Range

::: details Show Code

```vue
<script lang="ts" setup>
import { RSpace, RTimeSelect } from '@herouu/rebrush'
import { ref } from 'vue'

const startTime = ref('')
const endTime = ref('')
</script>

<template>
  <RSpace>
    <RTimeSelect
      v-model="startTime"
      :max-time="endTime"
      placeholder="Start time"
      start="08:30"
      step="00:15"
      end="18:30"
    />
    <RTimeSelect
      v-model="endTime"
      :min-time="startTime"
      placeholder="End time"
      start="08:30"
      step="00:15"
      end="18:30"
    />
  </RSpace>
</template>
```

:::

<RSpace>
  <RTimeSelect
    v-model="startTime"
    :max-time="endTime"
    placeholder="Start time"
    start="08:30"
    step="00:15"
    end="18:30"
  />
  <RTimeSelect
    v-model="endTime"
    :min-time="startTime"
    placeholder="End time"
    start="08:30"
    step="00:15"
    end="18:30"
  />
</RSpace>

## Usage

<RUsage file="src/time-select/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
