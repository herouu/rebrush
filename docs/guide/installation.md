# Installation

## NPM

```shell
npm i @herouu/rebrush
```

## Using from CDN

You can use Rebrush directly from a CDN via HTML tags:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@herouu/rebrush/dist/style.css">

<script type="importmap">
{
  "imports": {
    "@herouu/rebrush": "https://cdn.jsdelivr.net/npm/@herouu/rebrush/+esm",
    "vue": "https://cdn.jsdelivr.net/npm/vue/+esm"
  }
}
</script>
<script type="module">
import * as Rebrush from '@herouu/rebrush'
</script>
```
