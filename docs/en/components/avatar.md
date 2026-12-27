<script lang="ts" setup>
import { RAvatar, RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const name = ref('Cameron')
</script>

# Avatar

I C U.

## Example

::: details Show Code

```vue
<script lang="ts" setup>
import { RAvatar, RInput, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const name = ref('Cameron')
</script>

<template>
  <RSpace align="center">
    <RAvatar :name="name" />
    <RInput v-model="name" />
    <RAvatar :name="[...name].reverse().join('')" round />
  </RSpace>
</template>
```

:::

<RSpace align="center">
  <RAvatar :name="name" />
  <RInput v-model="name" />
  <RAvatar :name="[...name].reverse().join('')" round />
</RSpace>

## Usage

<RUsage file="src/avatar/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  See [Box Props](/en/components/box#props).

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  See [Box Styles](/en/components/box#styles).

  </RStyle>

  </template>

</RUsage>
