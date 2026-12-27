# 下拉菜单

显示下拉菜单。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RButton, RDropdown, RDropdownItem, RDropdownMenu } from '@herouu/rebrush'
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

## 用法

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

