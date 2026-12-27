<script lang="ts" setup>
import { RLoading, RText } from '@herouu/rebrush'
</script>

# Loading

Just a moment...

## Example

::: details Show Code

```vue
<script lang="ts" setup>
import { RLoading, RText } from '@herouu/rebrush'
</script>

<template>
  <RText>
    <RLoading />
    Don't turn off your computer
  </RText>
</template>
```

:::

<RText>
  <RLoading />
  Don't turn off your computer
</RText>

## Usage

<RUsage file="src/loading/index.vue" props>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  See [Space Props](/en/components/space#props).

  </RProp>

  </template>

</RUsage>
