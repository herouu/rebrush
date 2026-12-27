<script lang="ts" setup>
import { RCheckbox, RSelect, RSpace } from '@herouu/rebrush'
</script>

# 选择器

选择器组件。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RSelect } from '@herouu/rebrush'
</script>

<template>
  <RSelect placeholder="Test engineer rank">
    <RCheckbox value="" label="Stable" />
    <RCheckbox value="beta" />
    <RCheckbox value="dev" />
    <RCheckbox value="canary" />
  </RSelect>
</template>
```

:::

<RSelect placeholder="Test engineer rank">
  <RCheckbox value="" label="Stable" />
  <RCheckbox value="beta" />
  <RCheckbox value="dev" />
  <RCheckbox value="canary" />
</RSelect>

### 多选

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RSelect } from '@herouu/rebrush'
</script>

<template>
  <RSelect multiple placeholder="Exodia">
    <RCheckbox value="Right Arm" />
    <RCheckbox value="Left Arm" />
    <RCheckbox value="Right Leg" />
    <RCheckbox value="Left Leg" />
  </RSelect>
</template>
```

:::

<RSelect multiple placeholder="Exodia">
  <RCheckbox value="Right Arm" />
  <RCheckbox value="Left Arm" />
  <RCheckbox value="Right Leg" />
  <RCheckbox value="Left Leg" />
</RSelect>

### 状态

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RSelect, RSpace } from '@herouu/rebrush'
</script>

<template>
  <RSpace>
    <RSelect :model-value="[1]" multiple disabled>
      <RCheckbox :value="1" label="Basic User Info" />
    </RSelect>
    <RSelect loading placeholder="Arsenal" />
  </RSpace>
</template>
```

:::

<RSpace>
  <RSelect :model-value="[1]" multiple disabled>
    <RCheckbox :value="1" label="Basic User Info" />
  </RSelect>
  <RSelect loading placeholder="Arsenal" />
</RSpace>

### 可清除

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RSelect } from '@herouu/rebrush'
</script>

<template>
  <RSelect clearable placeholder="Blue time">
    <RCheckbox value="Spring" />
    <RCheckbox value="Summer" />
    <RCheckbox value="Autumn" />
    <RCheckbox value="Winter" />
  </RSelect>
</template>
```

:::

<RSelect clearable placeholder="Blue time">
  <RCheckbox value="Spring" />
  <RCheckbox value="Summer" />
  <RCheckbox value="Autumn" />
  <RCheckbox value="Winter" />
</RSelect>

### 树形

参见 [Checkbox Tree](/components/checkbox#tree)。

## 用法

<RUsage file="src/select/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
