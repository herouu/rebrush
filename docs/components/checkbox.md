<script lang="ts" setup>
import { RCheckbox, RCheckboxGroup, RSpace, RText } from '@herouu/rebrush'
import { ref } from 'vue'

const checked = ref(true)
const values = ref<string[]>([])
const value = ref<string | undefined>()
</script>

# 复选框

复选框组件，支持多选与分组。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox } from '@herouu/rebrush'
import { ref } from 'vue'

const checked = ref(true)
</script>

<template>
  <RSpace vertical>
    <RCheckbox v-model:checked="checked">Are you OK, Indian MI fans?</RCheckbox>
    <RText>Oh {{ checked ? 'yes!' : 'no...' }}</RText>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCheckbox v-model:checked="checked">Are you OK, Indian MI fans?</RCheckbox>
  <RText>Oh {{ checked ? 'yes!' : 'no...' }}</RText>
</RSpace>

### 分组

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RCheckboxGroup } from '@herouu/rebrush'
import { ref } from 'vue'

const values = ref<string[]>([])
</script>

<template>
  <RSpace vertical>
    <RCheckboxGroup v-model="values" vertical>
      <RCheckbox value="Peggy" />
      <RCheckbox value="George" />
      <RCheckbox value="Mummy" />
      <RCheckbox value="Daddy" />
    </RCheckboxGroup>
    <RText>{{ values.length ? values.join(', ') : 'Nobody' }} {{ values.length > 1 ? 'are' : 'is' }} going hiking.</RText>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCheckboxGroup v-model="values" vertical>
    <RCheckbox value="Peggy" />
    <RCheckbox value="George" />
    <RCheckbox value="Mummy" />
    <RCheckbox value="Daddy" />
  </RCheckboxGroup>
  <RText>{{ values.length ? values.join(', ') : 'Nobody' }} {{ values.length > 1 ? 'are' : 'is' }} going hiking.</RText>
</RSpace>

### 单选

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RCheckboxGroup } from '@herouu/rebrush'
import { ref } from 'vue'

const value = ref<string | undefined>()
</script>

<template>
  <RSpace vertical>
    <RCheckboxGroup v-model="value" :multiple="false">
      <RCheckbox value="Peggy" />
      <RCheckbox value="George" />
      <RCheckbox value="Mummy" />
      <RCheckbox value="Daddy" />
    </RCheckboxGroup>
    <RText>{{ value ?? 'Nobody' }} is going hiking.</RText>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCheckboxGroup v-model="value" :multiple="false">
    <RCheckbox value="Peggy" />
    <RCheckbox value="George" />
    <RCheckbox value="Mummy" />
    <RCheckbox value="Daddy" />
  </RCheckboxGroup>
  <RText>{{ value ?? 'Nobody' }} is going hiking.</RText>
</RSpace>

### 状态

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RSpace } from '@herouu/rebrush'

</script>

<template>
  <RSpace vertical>
    <RCheckbox disabled>I can't move.</RCheckbox>
    <RCheckbox indeterminate>Maybe I should make a decision sooner.</RCheckbox>
    <RCheckboxGroup vertical disabled>
      <RCheckbox value="1984" />
      <RCheckbox value="Ugly Americans" />
    </RCheckboxGroup>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCheckbox checked disabled>I can't move.</RCheckbox>
  <RCheckbox indeterminate>Maybe I should make a decision sooner.</RCheckbox>
  <RCheckboxGroup vertical disabled>
    <RCheckbox value="1984" />
    <RCheckbox value="Ugly Americans" />
  </RCheckboxGroup>
</RSpace>

### 树形

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RCheckboxGroup } from '@herouu/rebrush'
</script>

<template>
  <RSpace vertical>
    <RCheckboxGroup vertical :multiple="false">
      <RCheckbox value="Peggy's Family">
        <RSpace vertical>
          <RText>Peggy's Family</RText>
          <RCheckbox value="Peggy" />
          <RCheckbox value="George" />
          <RCheckbox value="Mummy" />
          <RCheckbox value="Daddy" />
        </RSpace>
      </RCheckbox>
      <RCheckbox value="Grandpa's Family">
        <RSpace vertical>
          <RText>Grandpa's Family</RText>
          <RCheckbox value="Grandpa" />
          <RCheckbox value="Granny" />
        </RSpace>
      </RCheckbox>
    </RCheckboxGroup>
  </RSpace>
</template>
```

:::

<RSpace vertical>
  <RCheckboxGroup vertical :multiple="false">
    <RCheckbox value="Peggy's Family">
      <RSpace vertical>
        <RText>Peggy's Family</RText>
        <RCheckbox value="Peggy" />
        <RCheckbox value="George" />
        <RCheckbox value="Mummy" />
        <RCheckbox value="Daddy" />
      </RSpace>
    </RCheckbox>
    <RCheckbox value="Grandpa's Family">
      <RSpace vertical>
        <RText>Grandpa's Family</RText>
        <RCheckbox value="Grandpa" />
        <RCheckbox value="Granny" />
      </RSpace>
    </RCheckbox>
  </RCheckboxGroup>
</RSpace>

## 用法

<RUsage file="src/checkbox/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  Unlike Space, the default value of Checkbox's `tag` is `label`.

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>

<RUsage file="src/checkbox/checkbox-group.vue" styles>

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #props>

  <RProp name="...">

  参见 [Space Props](/components/space#props)。

  </RProp>

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>
