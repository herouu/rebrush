# Layout Container

Quick page layout containers (Container/Header/Aside/Main/Footer).

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RAside, RContainer, RFooter, RHeader, RMain } from '@herouucn/roughness'
</script>

<template>
  <RContainer direction="vertical">
    <RHeader>Header</RHeader>
    <RContainer>
      <RAside width="160px">Aside</RAside>
      <RMain>Main</RMain>
    </RContainer>
    <RFooter>Footer</RFooter>
  </RContainer>
</template>
```

</RDetails>

## Usage

Use `RContainer` with `RHeader`, `RAside`, `RMain`, `RFooter`.
