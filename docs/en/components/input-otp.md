<script lang="ts" setup>
import { RInputOtp, RSpace } from '@herouu/rebrush'
import { ref } from 'vue'

const otp = ref('')
const masked = ref('123')
</script>

# Input OTP

Used to enter a one-time password (OTP).

## Example

### Basic

::: details Show Code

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

### Separator, Mask and Size

::: details Show Code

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

## Usage

<RUsage file="src/input-otp/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>
