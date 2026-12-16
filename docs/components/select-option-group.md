# Select Option Group

Group options inside Select.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RSelect, RSelectOption, RSelectOptionGroup } from '@herouu/roughness'
</script>

<template>
  <RSelect placeholder="Pick one">
    <RSelectOptionGroup label="Group">
      <RSelectOption value="a" label="Alpha" />
    </RSelectOptionGroup>
  </RSelect>
</template>
```

</RDetails>

## Usage

<RUsage file="src/select/option-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

