# 安装

## NPM

```shell
npm i @herouu/rebrush
```

## 通过 CDN 使用

你可以通过 HTML 标签直接从 CDN 使用 Rebrush：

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
