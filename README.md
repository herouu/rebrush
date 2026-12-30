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

You can find the documentation [on the website](https://rebrush.herouu.dpdns.org).

The docs site is available in Chinese by default at [https://rebrush.herouu.dpdns.org/](https://rebrush.herouu.dpdns.org/) and in English at [https://rebrush.herouu.dpdns.org/en/](https://rebrush.herouu.dpdns.org/en/).

The docs site is deployed at the root of `rebrush.herouu.dpdns.org` by default. Set `REBRUSH_BASE=/subpath/` to build for a sub-path deployment.

### Deploy docs as an independent Cloudflare Worker

`wrangler.jsonc` configures an assets-only Worker named `rebrush-docs` that serves `docs/.vitepress/dist` at `rebrush.herouu.dpdns.org` as a Cloudflare Workers Custom Domain. It is routed separately from the main blog Pages project:

```shell
npx wrangler login
pnpm docs:build
pnpm docs:deploy
```

### AI-friendly resources

- [llms.txt](https://rebrush.herouu.dpdns.org/llms.txt): concise index for LLMs and coding agents
- [llms-full.txt](https://rebrush.herouu.dpdns.org/llms-full.txt): full component API reference in plain text
- [components.json](https://rebrush.herouu.dpdns.org/components.json): machine-readable component manifest
- [AI guide](https://rebrush.herouu.dpdns.org/guide/ai): usage guidance for AI coding and browser agents

Rebrush exposes stable DOM hooks for agents: component roots receive `data-r-component="R..."` when used with the default plugin or `installRebrushMetadata(app)`, and `RThemeProvider` exposes `data-r-theme` and `data-r-skin`.

## Acknowledgments

Rebrush is inspired by and references the [Roughness](https://github.com/CyanSalt/roughness) project. Portions derived from Roughness remain subject to its ISC license; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md). Rebrush uses [Rough.js](https://roughjs.com/) for its sketch rendering primitives and supports [chartjs-plugin-roughness](https://www.npmjs.com/package/chartjs-plugin-roughness) for hand-drawn charts in the documentation.

Also thanks to Sora and Celeste for their encouragement.

## License

MIT &copy; Rebrush contributors

Portions derived from the [Roughness](https://github.com/CyanSalt/roughness) project are distributed under the ISC License. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for the original copyright and license notice.
