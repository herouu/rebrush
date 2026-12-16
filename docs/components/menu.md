# Menu

Navigation menu for pages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RMenu, RMenuItem, RMenuItemGroup, RSubMenu } from '@herouu/roughness'
</script>

<template>
  <RMenu default-active="home">
    <RMenuItem index="home">Home</RMenuItem>
    <RSubMenu index="docs" title="Docs">
      <RMenuItemGroup title="Guide">
        <RMenuItem index="install">Install</RMenuItem>
      </RMenuItemGroup>
    </RSubMenu>
  </RMenu>
</template>
```

</RDetails>

## Usage

<RUsage file="src/menu/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/menu/menu-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/menu/menu-item-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/menu/sub-menu.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

