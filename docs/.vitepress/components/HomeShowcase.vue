<script lang="ts" setup>
import { RButton, RInput, RSpace, RTag, RThemeProvider } from '../../../src'
import { withBase } from 'vitepress'

interface ThemePreview {
  name: string,
  label: string,
  description: string,
  dark: boolean,
  accent: string,
}

const themes: ThemePreview[] = [
  {
    name: 'paper',
    label: 'Paper',
    description: 'Ruled notebook paper with warm ink and playful handwriting.',
    dark: false,
    accent: '#3b6ea5',
  },
  {
    name: 'ghibli',
    label: 'Ghibli',
    description: 'Sunlit, soft countryside colors with rounded shapes.',
    dark: false,
    accent: '#4f8fbf',
  },
  {
    name: 'cel',
    label: 'Cel',
    description: 'Bold ink outlines, flat vivid colors and hard-edged shadows.',
    dark: false,
    accent: '#2f6fed',
  },
  {
    name: 'metal',
    label: 'Metal',
    description: 'Brushed steel surfaces with crisp industrial highlights.',
    dark: true,
    accent: '#8fb2d4',
  },
  {
    name: 'pencil',
    label: 'Pencil',
    description: 'Graphite sketching on gridded paper.',
    dark: false,
    accent: '#5c6b5c',
  },
  {
    name: 'admin',
    label: 'Admin',
    description: 'Clean enterprise interface inspired by Ant Design.',
    dark: false,
    accent: '#1677ff',
  },
]
</script>

<template>
  <section class="home-showcase">
    <div class="home-showcase__heading">
      <span class="home-showcase__eyebrow">Built-in themes</span>
      <h2>One library, <span>many styles</span></h2>
      <p>From sketchbook paper to enterprise dashboards — switch a single theme name, or compose your own with design tokens.</p>
    </div>

    <div class="home-showcase__grid">
      <article
        v-for="theme in themes"
        :key="theme.name"
        class="home-theme-card"
        :style="{ '--home-theme-accent': theme.accent }"
      >
        <RThemeProvider
          :theme="theme.name"
          :dark="theme.dark"
          class="home-theme-preview"
        >
          <div class="home-theme-preview__bar">
            <span class="home-theme-preview__dot" />
            <span class="home-theme-preview__dot" />
            <span class="home-theme-preview__dot" />
            <span class="home-theme-preview__name">{{ theme.label }}</span>
          </div>
          <div class="home-theme-preview__body">
            <RSpace align="center" wrap :gap="8">
              <RButton filled color="primary" size="small">Primary</RButton>
              <RButton size="small">Button</RButton>
              <RTag color="success" size="small">Tag</RTag>
            </RSpace>
            <RSpace align="center" wrap :gap="8">
              <RInput placeholder="Input" class="home-theme-preview__input" />
              <RButton round size="small" color="primary">Round</RButton>
            </RSpace>
          </div>
        </RThemeProvider>
        <div class="home-theme-card__meta">
          <h3>{{ theme.label }}</h3>
          <p>{{ theme.description }}</p>
        </div>
      </article>
    </div>

    <div class="home-showcase__footer">
      <RButton tag="a" :href="withBase('/guide/theme')" color="primary" filled round>
        Explore themes
      </RButton>
      <RButton tag="a" :href="withBase('/components/theme-provider')" round>
        Theme Provider
      </RButton>
    </div>
  </section>
</template>

<style scoped>
.home-showcase {
  position: relative;
  max-width: 1152px;
  margin: 24px auto 0;
  padding: 0 24px 24px;
}

.home-showcase__heading {
  max-width: 680px;
  margin: 0 auto 36px;
  text-align: center;
}

.home-showcase__eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 35%, var(--vp-c-divider));
  border-radius: 999px;
  background: color-mix(in srgb, var(--vp-c-brand-1) 8%, transparent);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.home-showcase__heading h2 {
  margin: 16px 0 10px;
  border: 0;
  color: var(--vp-c-text-1);
  font-size: clamp(1.9rem, 3.4vw, 2.7rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.12;
}

.home-showcase__heading h2 span {
  background: linear-gradient(120deg, var(--vp-c-brand-1), #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.home-showcase__heading p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.7;
}

.home-showcase__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.home-theme-card {
  display: flex;
  flex-direction: column;
  padding: 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: color-mix(in srgb, var(--vp-c-bg-soft) 82%, var(--vp-c-bg));
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.home-theme-card:hover {
  border-color: color-mix(in srgb, var(--home-theme-accent) 55%, var(--vp-c-divider));
  box-shadow: 0 22px 44px -28px color-mix(in srgb, var(--home-theme-accent) 65%, transparent);
  transform: translateY(-4px);
}

.home-theme-preview {
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  min-height: 154px;
  padding: 12px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--vp-c-text-1) 12%, transparent);
  border-radius: 12px;
}

.home-theme-preview__bar {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 2px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.65;
  text-transform: uppercase;
}

.home-theme-preview__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.4;
}

.home-theme-preview__name {
  margin-inline-start: auto;
}

.home-theme-preview__body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.home-theme-preview__input {
  inline-size: 140px;
}

.home-theme-card__meta {
  padding: 14px 8px 8px;
}

.home-theme-card__meta h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 6px;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.home-theme-card__meta h3::before {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--home-theme-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--home-theme-accent) 20%, transparent);
  content: '';
}

.home-theme-card__meta p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

.home-showcase__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

@media (max-width: 959px) {
  .home-showcase__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .home-showcase__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
