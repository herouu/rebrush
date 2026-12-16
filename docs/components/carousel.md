# Carousel

Display content in a rotating carousel.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCarousel, RCarouselItem } from '@herouu/roughness'
</script>

<template>
  <RCarousel height="180px">
    <RCarouselItem>
      <div>One</div>
    </RCarouselItem>
    <RCarouselItem>
      <div>Two</div>
    </RCarouselItem>
  </RCarousel>
</template>
```

</RDetails>

## Usage

<RUsage file="src/carousel/index.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>


<RUsage file="src/carousel/carousel-item.vue">

  <template #title="{ title }">

  ### {{ title }}

  </template>

</RUsage>

