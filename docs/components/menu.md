# Menu

Navigation menu for pages.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RMenu, RMenuItem, RMenuItemGroup, RSubMenu } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/menu/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/menu/menu-item.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/menu/menu-item-group.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/menu/sub-menu.vue" headingDepth="3"></include>
</Markdown>
