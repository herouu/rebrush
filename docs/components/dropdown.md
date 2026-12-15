# Dropdown

Display a dropdown menu.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RButton, RDropdown, RDropdownItem, RDropdownMenu } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/dropdown/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/dropdown/dropdown-menu.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/dropdown/dropdown-item.vue" headingDepth="3"></include>
</Markdown>
