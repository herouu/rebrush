# 选择选项组

对选择器选项进行分组。

## 示例

<RDetails>
  <template #summary>查看代码</template>

```vue
<script lang="ts" setup>
import { RSelect, RSelectOption, RSelectOptionGroup } from '@herouu/rebrush'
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

## 用法

<RUsage file="src/select/option-group.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

