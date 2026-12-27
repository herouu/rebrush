<script lang="ts" setup>
import { RCheckbox, RForm, RFormItem, RInput, RRate, RSelect, RSwitch, RText } from '@herouu/rebrush'
import { ref } from 'vue'

let label = ref<string>('Label')
let labelInline = ref(false)
let required = ref(true)
</script>

# 表单

表单组件，支持校验与布局。

## 示例

::: details 查看代码

```vue
<script lang="ts" setup>
import { RCheckbox, RForm, RFormItem, RInput, RRate, RSelect, RSwitch, RText } from '@herouu/rebrush'
import { ref } from 'vue'

let labelInline = ref(false)
</script>

<template>
  <RForm :label-inline="labelInline">
    <RFormItem name="label-inline">
      <RSwitch v-model="labelInline" />
    </RFormItem>
    <RFormItem name="label">
      <RInput v-model="label" />
    </RFormItem>
    <RFormItem name="required" :required="required">
      <RCheckbox v-model:checked="required" />
    </RFormItem>
    <RFormItem name="drink">
      <RSelect>
        <RCheckbox value="juice" />
        <RCheckbox value="milk" />
      </RSelect>
    </RFormItem>
    <RFormItem name="satisfaction">
      <RRate />
      <template #message>
        <RText color="comment" size="small">Please support us a lot!</RText>
      </template>
    </RFormItem>
  </RForm>
</template>
```

:::

<RForm :label-inline="labelInline">
  <RFormItem name="label-inline">
    <RSwitch v-model="labelInline" />
  </RFormItem>
  <RFormItem name="label">
    <template #label>{{ label }}</template>
    <RInput v-model="label" />
  </RFormItem>
  <RFormItem name="required" :required="required">
    <RCheckbox v-model:checked="required" />
  </RFormItem>
  <RFormItem name="drink">
    <RSelect>
      <RCheckbox value="juice" />
      <RCheckbox value="milk" />
    </RSelect>
  </RFormItem>
  <RFormItem name="satisfaction">
    <RRate />
    <template #message>
      <RText color="comment" size="small">Please support us a lot!</RText>
    </template>
  </RFormItem>
</RForm>

## 用法

<RUsage file="src/form/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

<RUsage file="src/form/form-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

  <template #styles>

  <RStyle name="...">

  参见 [Space Styles](/components/space#styles)。

  </RStyle>

  </template>

</RUsage>
