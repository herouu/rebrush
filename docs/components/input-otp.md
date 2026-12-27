<script lang="ts" setup>
import { RInputOtp, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const otp = ref('')
const masked = ref('123')
</script>

# 一次性密码输入框

用于输入一次性密码（OTP）。

## 示例

### 基础用法

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInputOtp } from '@herouu/rebrush'
import { ref } from 'vue'

const otp = ref('')
</script>

<template>
  <RInputOtp v-model="otp" />
</template>
```

:::

<RInputOtp v-model="otp" />

<p>Value: {{ otp }}</p>

### 分隔符、掩码与尺寸

::: details 查看代码

```vue
<script lang="ts" setup>
import { RInputOtp, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const masked = ref('123')
</script>

<template>
  <RSpace direction="vertical" align="start">
    <RInputOtp v-model="masked" mask separator="—" />
    <RInputOtp :length="4" size="small" type="filled" />
    <RInputOtp :length="8" size="large" type="underlined" readonly />
  </RSpace>
</template>
```

:::

<RSpace direction="vertical" align="start">
  <RInputOtp v-model="masked" mask separator="—" />
  <RInputOtp :length="4" size="small" type="filled" />
  <RInputOtp :length="8" size="large" type="underlined" readonly />
</RSpace>

## 用法

<RUsage file="src/input-otp/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
