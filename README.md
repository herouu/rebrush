<p align="center">
<a href="https://github.com/herouu/rebrush">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/herouu/rebrush/main/docs/rebrush-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/herouu/rebrush/main/docs/rebrush.svg">
    <img alt="Rebrush" src="https://raw.githubusercontent.com/herouu/rebrush/main/docs/rebrush.svg">
  </picture>
</a>
<br>
A Vue 3 component library with switchable themes — from hand-drawn sketches to polished interfaces.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@herouu/rebrush">
    <img src="https://img.shields.io/npm/v/@herouu/rebrush.svg">
  </a>
</p>

*Wordmark rendered with the Poppins typeface.*

## Installation

```shell
npm i @herouu/rebrush
```

Or from a CDN like [jsdelivr](https://www.jsdelivr.com/) via HTML.

## Documentation

You can find the documentation [on the website](https://herouu.dpdns.org/rebrush).

The docs site is available in Chinese by default at [https://herouu.dpdns.org/rebrush/](https://herouu.dpdns.org/rebrush/) and in English at [https://herouu.dpdns.org/rebrush/en/](https://herouu.dpdns.org/rebrush/en/).

The docs site is deployed as a sub-path at `/rebrush/` by default. Set `REBRUSH_BASE=/` to build for a root domain.

### Deploy docs as an independent Cloudflare Worker

`wrangler.jsonc` configures an assets-only Worker named `rebrush-docs` that serves `docs/.vitepress/dist` at `herouu.dpdns.org/rebrush*` using Workers Static Assets `assets.base_path`. It is routed separately from the main blog Pages project:

```shell
npx wrangler login
pnpm docs:build
pnpm docs:deploy
```

### AI-friendly resources

- [llms.txt](https://herouu.dpdns.org/rebrush/llms.txt): concise index for LLMs and coding agents
- [llms-full.txt](https://herouu.dpdns.org/rebrush/llms-full.txt): full component API reference in plain text
- [components.json](https://herouu.dpdns.org/rebrush/components.json): machine-readable component manifest
- [AI guide](https://herouu.dpdns.org/rebrush/guide/ai): usage guidance for AI coding and browser agents

Rebrush exposes stable DOM hooks for agents: component roots receive `data-r-component="R..."` when used with the default plugin or `installRebrushMetadata(app)`, and `RThemeProvider` exposes `data-r-theme` and `data-r-skin`.

## Acknowledgments

Rebrush is inspired by and references the [Roughness](https://github.com/CyanSalt/roughness) project. Portions derived from Roughness remain subject to its ISC license; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). Rebrush uses [Rough.js](https://roughjs.com/) for its sketch rendering primitives and supports [chartjs-plugin-roughness](https://www.npmjs.com/package/chartjs-plugin-roughness) for hand-drawn charts in the documentation.

Also thanks to Sora and Celeste for their encouragement.

## License

MIT &copy; Rebrush contributors

Portions derived from the [Roughness](https://github.com/CyanSalt/roughness) project are distributed under the ISC License. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for the original copyright and license notice.
