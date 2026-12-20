<script lang="ts" setup>
import '../common/style.scss'
import { computed } from 'vue'
import type { ThemeDefinition } from '../common/theme'
import { getThemeGraphicsConfigs, resolveTheme, resolveThemeSurface, resolveThemeVars, useDark } from '../common/theme'
import { useGraphicsConfig } from '../graphics/utils'

defineOptions({
  name: 'RThemeProvider',
})

const {
  dark: userDark = undefined,
  tag = 'div',
  theme = 'default',
} = defineProps<{
  /**
   * Whether to use the dark palette of the theme. Defaults to following the document dark mode.
   */
  dark?: boolean,
  /**
   * HTML tag for rendering the theme provider root.
   * @default 'div'
   */
  tag?: string,
  /**
   * Name of a registered theme or a theme definition.
   * @default 'default'
   * @type {string | import('../common/theme').ThemeDefinition}
   */
  theme?: string | ThemeDefinition,
}>()

defineSlots<{
  /** Content wrapped by the theme provider. */
  default?: (props: {}) => any,
}>()

const rootDark = useDark()
const isDark = computed(() => userDark ?? rootDark.value)
const definition = computed(() => resolveTheme(theme))
const style = computed(() => ({
  ...resolveThemeVars(definition.value, isDark.value),
  ...resolveThemeSurface(definition.value, isDark.value),
}))

useGraphicsConfig(() => getThemeGraphicsConfigs(definition.value))
</script>

<template>
  <component
    :is="tag"
    :class="['r-theme-provider', { 'is-dark': isDark }]"
    :data-r-theme="definition.name"
    data-r-skin="token"
    :style="style"
  >
    <slot></slot>
  </component>
</template>

<style lang="scss">
.r-theme-provider {
  color: var(--r-common-color);
  font-family: var(--r-common-font-family);
  background-color: var(--r-common-background-color);
}

[data-r-skin] {
  .r-graphics {
    display: var(--r-theme-graphics);
  }

  .r-card {
    background: var(--r-theme-card-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-radius);
    box-shadow: var(--r-theme-shadow);
  }

  .r-input,
  .r-select {
    min-block-size: var(--r-theme-control-min-block-size);
    background: var(--r-theme-control-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-control-radius);
    box-shadow: var(--r-theme-control-shadow);
    transition: border-color 0.2s, box-shadow 0.2s;

    &:hover {
      border-color: var(--r-theme-accent);
    }

    &:focus-within {
      border-color: var(--r-theme-accent);
    }
  }

  .r-select__dropdown {
    background: var(--r-theme-card-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-radius);
    box-shadow: var(--r-theme-shadow);
  }

  .r-button {
    min-block-size: var(--r-theme-control-min-block-size);
    background: var(--r-theme-button-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-control-radius);
    box-shadow: var(--r-theme-control-shadow);
    transition: transform 0.12s, box-shadow 0.12s, border-color 0.2s, background-color 0.2s;

    &:hover:not(:disabled) {
      border-color: var(--r-theme-accent);
      box-shadow: var(--r-theme-hover-shadow);
      transform: var(--r-theme-hover-transform);
    }

    &:active:not(:disabled) {
      transform: var(--r-theme-press-transform);
    }

    &.is-filled {
      background: color-mix(in srgb, var(--r-element-color) var(--r-theme-fill-strength), transparent);
      color: var(--r-theme-filled-text, var(--R-button-color));
      text-shadow: var(--r-theme-filled-text-shadow);

      &:not(.primary, .info, .success, .warning, .error, .comment) {
        background: var(--r-theme-filled-neutral-surface);
        color: var(--r-theme-filled-neutral-text, var(--R-button-color));
      }
    }
  }

  .r-tag,
  .r-check-tag {
    background: var(--r-theme-control-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-control-radius);
  }

  .r-checkbox__control {
    background: var(--r-theme-control-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-control-radius);
  }

  .r-checkbox:has(> .r-checkbox__input:checked) .r-checkbox__control {
    background: var(--r-theme-checked-surface);
    border-color: var(--r-theme-accent);

    &::after {
      display: grid;
      block-size: 100%;
      color: var(--r-theme-check-mark-color);
      content: var(--r-theme-check-mark);
      font-size: 0.8em;
      font-weight: 700;
      place-items: center;
    }
  }

  .r-switch__control {
    position: relative;
    background: var(--r-theme-track);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--R-switch-control-size);

    &::after {
      position: absolute;
      inset-block: 2px;
      inset-inline-start: 2px;
      block-size: calc(var(--R-switch-control-size) - 6px);
      inline-size: calc(var(--R-switch-control-size) - 6px);
      border: var(--r-theme-border-width) solid var(--r-theme-border);
      border-radius: 50%;
      background: var(--r-theme-control-surface);
      box-shadow: var(--r-theme-control-shadow);
      content: var(--r-theme-switch-handle);
      transition: inset-inline-start 0.2s;
    }
  }

  .r-switch:has(> .r-switch__input:checked) .r-switch__control {
    background: var(--r-theme-track-checked);

    &::after {
      inset-inline-start: calc(100% - var(--R-switch-control-size) + 4px);
    }
  }

  .r-table th,
  .r-table td {
    border-block-end: var(--r-theme-border-width) solid var(--r-theme-border);
  }

  .r-table th {
    background: var(--r-theme-hover-surface);
  }

  .r-table tbody tr:hover td {
    background: var(--r-theme-hover-surface);
  }

  .r-menu-item__button:hover {
    background: var(--r-theme-hover-surface);
  }

  .r-menu-item.is-active > .r-menu-item__button {
    color: var(--r-theme-accent);
  }

  .r-tab-anchor:hover {
    background: var(--r-theme-hover-surface);
  }

  .r-pagination__button {
    background: var(--r-theme-button-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-control-radius);
  }

  .r-pagination__button.is-active {
    border-color: var(--r-theme-accent);
    color: var(--r-theme-accent);
  }

  .r-dialog__card {
    background: var(--r-theme-card-surface);
    border: var(--r-theme-border-width) solid var(--r-theme-border);
    border-radius: var(--r-theme-radius);
    box-shadow: var(--r-theme-shadow);
  }
}
</style>
