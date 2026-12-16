# Dropdown

Display a dropdown menu.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RDropdown, RDropdownItem, RDropdownMenu } from '@herouu/roughness'
</script>

<template>
  <RDropdown>
    <template #anchor>
      <RButton>Menu</RButton>
    </template>
    <template #dropdown>
      <RDropdownMenu>
        <RDropdownItem command="action">Action</RDropdownItem>
      </RDropdownMenu>
    </template>
  </RDropdown>
</template>
```

</RDetails>

## Usage

<RUsage file="src/dropdown/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/dropdown/dropdown-menu.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/dropdown/dropdown-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

