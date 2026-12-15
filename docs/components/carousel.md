# Carousel

Display content in a rotating carousel.

## Example

<RDetails>
  <template #summary>Show Code</template>

```vue
<script lang="ts" setup>
import { RCarousel, RCarouselItem } from '@herouucn/roughness'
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

<Markdown>
<include src="../../src/carousel/index.vue" headingDepth="3"></include>
</Markdown>

<Markdown>
<include src="../../src/carousel/carousel-item.vue" headingDepth="3"></include>
</Markdown>
