# Installation

## NPM

```shell
npm i @herouu/roughness
```

## Using from CDN

You can use Roughness directly from a CDN via HTML tags:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@herouu/roughness/dist/style.css">

<script type="importmap">
{
  "imports": {
    "@herouu/roughness": "https://cdn.jsdelivr.net/npm/@herouu/roughness/+esm",
    "vue": "https://cdn.jsdelivr.net/npm/vue/+esm"
  }
}
</script>
<script type="module">
import * as Roughness from '@herouu/roughness'
</script>
```
