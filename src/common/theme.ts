import { useMutationObserver } from '@vueuse/core'
import type { Options } from 'roughjs/bin/core'
import type { CSSProperties } from 'vue'
import { computed, customRef, reactive, ref, watch, watchEffect } from 'vue'
import type { GraphicsConfig } from '../graphics/utils'
import { setThemeGraphicsConfig } from '../graphics/utils'

export function useDark() {
  return customRef<boolean>((track, trigger) => {
    let dark = false
    // for SSR
    if (typeof document !== 'undefined') {
      dark = document.documentElement.classList.contains('dark')
      useMutationObserver(document.documentElement, entries => {
        dark = (entries[0].target as HTMLElement).classList.contains('dark')
        trigger()
      }, {
        attributes: true,
        attributeFilter: ['class'],
      })
    }
    return {
      get: () => {
        track()
        return dark
      },
      set: value => {
        document.documentElement.classList.toggle('dark', value)
      },
    }
  })
}

export interface Colors {
  textColor: string,
  backgroundColor: string,
  placeholderColor: string,
  commentColor: string,
  primaryColor: string,
  infoColor: string,
  successColor: string,
  warningColor: string,
  errorColor: string,
}

export const lightColors: Colors = {
  textColor: '#383a42',
  backgroundColor: '#fafafa',
  placeholderColor: '#383a4240',
  commentColor: '#383a4280',
  primaryColor: '#4078f2',
  infoColor: '#0184bc',
  successColor: '#50a14f',
  warningColor: '#c18401',
  errorColor: '#ca1243',
}

export const darkColors: Colors = {
  textColor: '#abb2bf',
  backgroundColor: '#282c34',
  placeholderColor: '#abb2bf60',
  commentColor: '#abb2bf80',
  primaryColor: '#61aff0',
  infoColor: '#56b6c2',
  successColor: '#98c379',
  warningColor: '#e5c07b',
  errorColor: '#be5046',
}

export interface ThemeFonts {
  /** Font family used by components. */
  sans?: string,
  /** Font family used by monospaced content. */
  mono?: string,
  /** Base font size of components. */
  size?: string,
  /** Base line height of components. */
  lineHeight?: string,
}

export interface ThemeSurface {
  /** Background color of the theme surface. */
  backgroundColor?: string,
  /** Background image of the theme surface, usually a gradient or texture. */
  backgroundImage?: string,
  /** Background size of the theme surface. */
  backgroundSize?: string,
  /** Background repeat of the theme surface. */
  backgroundRepeat?: string,
  /** Background attachment of the theme surface. */
  backgroundAttachment?: string,
}

export interface ThemeDefinition {
  /** Unique identifier of the theme. */
  name: string,
  /** Display label of the theme. */
  label?: string,
  /** Colors used in light mode, merged with the default light palette. */
  light?: Partial<Colors>,
  /** Colors used in dark mode, merged with the default dark palette. */
  dark?: Partial<Colors>,
  /** Font families and typography of the theme. */
  fonts?: ThemeFonts,
  /** Additional CSS custom properties applied with the theme. */
  cssVars?: Record<`--r-${string}`, string>,
  /** Rough.js options applied to all graphics. */
  graphics?: Options,
  /** Rough.js options applied to specific graphics selectors. */
  componentGraphics?: GraphicsConfig[],
  /**
   * Shape and decoration tokens of the theme, used by the shared skin styles.
   * Tokens are emitted as `--r-theme-*` custom properties, so nested providers can override them.
   */
  tokens?: {
    light?: ThemeTokens,
    dark?: ThemeTokens,
  },
  /** Surface styles used in light and dark mode. */
  surface?: {
    light?: ThemeSurface,
    dark?: ThemeSurface,
  },
}

export interface ThemeTokens {
  /** Background of cards. Any CSS `background` value. */
  cardSurface?: string,
  /** Background of inputs and selects. Any CSS `background` value. */
  controlSurface?: string,
  /** Background of buttons. Any CSS `background` value. */
  buttonSurface?: string,
  /** Background of hovered list items, such as menus and table rows. */
  hoverSurface?: string,
  /** Border color of containers and controls. */
  border?: string,
  /** Border width of containers and controls. */
  borderWidth?: string,
  /** Corner radius of containers. */
  radius?: string,
  /** Corner radius of controls. */
  controlRadius?: string,
  /** Shadow of containers. */
  shadow?: string,
  /** Shadow of controls. */
  controlShadow?: string,
  /** Shadow of buttons when hovered. */
  hoverShadow?: string,
  /** Transform of buttons when hovered, e.g. `translateY(-1px)`. */
  hoverTransform?: string,
  /** Transform of buttons when pressed. */
  pressTransform?: string,
  /** Accent color of hovered buttons, used as the border color. */
  accent?: string,
  /** Percentage of the element color used as the fill of filled buttons, boxes and tags. */
  fillStrength?: string,
  /** Track color of switches when closed. */
  track?: string,
  /** Track color of switches when opened. */
  trackChecked?: string,
  /** Background of checked checkboxes. */
  checkedSurface?: string,
  /** Mark drawn in checked checkboxes, as a CSS `content` value. */
  checkMark?: string,
  /** Color of the checkbox mark. */
  checkMarkColor?: string,
  /** Handle of switches, as a CSS `content` value; `""` draws a circle. */
  switchHandle?: string,
  /** Text shadow of filled buttons. */
  filledTextShadow?: string,
  /** Text color of filled buttons with a semantic color. */
  filledText?: string,
  /** Background of filled buttons with the default color. */
  filledNeutralSurface?: string,
  /** Text color of filled buttons with the default color. */
  filledNeutralText?: string,
  /** Minimum block size of controls. */
  controlMinBlockSize?: string,
  /** Whether Rough.js graphics are rendered: `inline` or `none`. */
  graphics?: 'inline' | 'none',
}

const themeTokenKeys: Record<keyof ThemeTokens, string> = {
  cardSurface: '--r-theme-card-surface',
  controlSurface: '--r-theme-control-surface',
  buttonSurface: '--r-theme-button-surface',
  hoverSurface: '--r-theme-hover-surface',
  border: '--r-theme-border',
  borderWidth: '--r-theme-border-width',
  radius: '--r-theme-radius',
  controlRadius: '--r-theme-control-radius',
  shadow: '--r-theme-shadow',
  controlShadow: '--r-theme-control-shadow',
  hoverShadow: '--r-theme-hover-shadow',
  hoverTransform: '--r-theme-hover-transform',
  pressTransform: '--r-theme-press-transform',
  accent: '--r-theme-accent',
  fillStrength: '--r-theme-fill-strength',
  track: '--r-theme-track',
  trackChecked: '--r-theme-track-checked',
  checkedSurface: '--r-theme-checked-surface',
  checkMark: '--r-theme-check-mark',
  checkMarkColor: '--r-theme-check-mark-color',
  switchHandle: '--r-theme-switch-handle',
  filledTextShadow: '--r-theme-filled-text-shadow',
  filledText: '--r-theme-filled-text',
  filledNeutralSurface: '--r-theme-filled-neutral-surface',
  filledNeutralText: '--r-theme-filled-neutral-text',
  controlMinBlockSize: '--r-theme-control-min-block-size',
  graphics: '--r-theme-graphics',
}

/**
 * Neutral values used for every token a theme does not set.
 * They keep the shared skin styles invisible, so nested providers never inherit another theme's tokens.
 */
const neutralThemeTokens: Required<ThemeTokens> = {
  cardSurface: 'transparent',
  controlSurface: 'transparent',
  buttonSurface: 'transparent',
  hoverSurface: 'transparent',
  border: 'transparent',
  borderWidth: '0px',
  radius: '0px',
  controlRadius: '0px',
  shadow: 'none',
  controlShadow: 'none',
  hoverShadow: 'none',
  hoverTransform: 'none',
  pressTransform: 'none',
  accent: 'transparent',
  fillStrength: '0%',
  track: 'transparent',
  trackChecked: 'transparent',
  checkedSurface: 'transparent',
  checkMark: 'none',
  checkMarkColor: 'currentColor',
  switchHandle: 'none',
  filledTextShadow: 'var(--r-common-stroke-text-shadow)',
  filledText: 'initial',
  filledNeutralSurface: 'transparent',
  filledNeutralText: 'initial',
  controlMinBlockSize: 'auto',
  graphics: 'inline',
}

const colorVarMap: Record<keyof Colors, string> = {
  textColor: '--r-common-color',
  backgroundColor: '--r-common-background-color',
  placeholderColor: '--r-common-placeholder-color',
  commentColor: '--r-common-comment-color',
  primaryColor: '--r-common-primary-color',
  infoColor: '--r-common-info-color',
  successColor: '--r-common-success-color',
  warningColor: '--r-common-warning-color',
  errorColor: '--r-common-error-color',
}

export const defaultTheme: ThemeDefinition = {
  name: 'default',
  label: 'Default',
  light: { ...lightColors },
  dark: { ...darkColors },
}

export const paperTheme: ThemeDefinition = {
  name: 'paper',
  label: 'Paper',
  tokens: {
    light: {
      cardSurface: 'rgba(255, 255, 255, 0.35)',
      controlSurface: 'rgba(255, 255, 255, 0.38)',
      hoverSurface: 'rgba(76, 122, 171, 0.08)',
      border: 'transparent',
      borderWidth: '0px',
      radius: '3px',
      controlRadius: '2px 2px 6px 2px',
      shadow: 'none',
      controlShadow: '0 2px 0 rgba(76, 122, 171, 0.22)',
      track: 'color-mix(in srgb, var(--r-common-color) 25%, transparent)',
      graphics: 'inline',
    },
    dark: {
      cardSurface: 'rgba(255, 255, 255, 0.04)',
      controlSurface: 'rgba(255, 255, 255, 0.06)',
      hoverSurface: 'rgba(160, 190, 220, 0.1)',
      controlShadow: 'none',
    },
  },
  light: {
    textColor: '#2f2a24',
    backgroundColor: '#fbf7ec',
    placeholderColor: '#2f2a2459',
    commentColor: '#2f2a2499',
    primaryColor: '#3b6ea5',
    infoColor: '#5b8fa8',
    successColor: '#5c8a4e',
    warningColor: '#b9862f',
    errorColor: '#b84a3a',
  },
  dark: {
    textColor: '#e8e1d1',
    backgroundColor: '#2b2924',
    placeholderColor: '#e8e1d166',
    commentColor: '#e8e1d1a0',
    primaryColor: '#7fb0e0',
    infoColor: '#7fb8cf',
    successColor: '#8fbd7f',
    warningColor: '#e0b567',
    errorColor: '#e08575',
  },
  fonts: {
    sans: `'Segoe Print', 'Comic Sans MS', 'Xiaolai SC', cursive`,
    mono: `'Annotation Mono', 'Courier New', monospace`,
  },
  cssVars: {
    '--r-common-stroke-width': '1.5px',
    '--r-common-box-padding-inline': 'calc(1em + 6px)',
  },
  graphics: {
    roughness: 1.2,
    bowing: 1,
    fillStyle: 'hachure',
    hachureAngle: -41,
    hachureGap: 6,
    fillWeight: 0.8,
  },
  surface: {
    light: {
      backgroundColor: '#fbf7ec',
      backgroundImage: 'repeating-linear-gradient(transparent 0, transparent 31px, rgba(76, 122, 171, 0.22) 31px, rgba(76, 122, 171, 0.22) 32px)',
    },
    dark: {
      backgroundColor: '#2b2924',
      backgroundImage: 'repeating-linear-gradient(transparent 0, transparent 31px, rgba(160, 190, 220, 0.16) 31px, rgba(160, 190, 220, 0.16) 32px)',
    },
  },
}

export const ghibliTheme: ThemeDefinition = {
  name: 'ghibli',
  label: 'Ghibli',
  tokens: {
    light: {
      cardSurface: 'rgba(255, 252, 235, 0.62)',
      controlSurface: 'rgba(255, 252, 235, 0.78)',
      hoverSurface: 'rgba(255, 252, 235, 0.5)',
      border: 'transparent',
      borderWidth: '0px',
      radius: '14px',
      controlRadius: '14px',
      shadow: '0 5px 16px rgba(74, 91, 62, 0.14)',
      controlShadow: '0 5px 16px rgba(74, 91, 62, 0.14)',
      track: 'rgba(74, 91, 62, 0.25)',
      graphics: 'inline',
    },
    dark: {
      cardSurface: 'rgba(255, 250, 235, 0.06)',
      controlSurface: 'rgba(255, 250, 235, 0.08)',
      hoverSurface: 'rgba(255, 250, 235, 0.1)',
    },
  },
  light: {
    textColor: '#3d3a33',
    backgroundColor: '#f4ecd8',
    placeholderColor: '#3d3a3366',
    commentColor: '#3d3a3399',
    primaryColor: '#4f8fbf',
    infoColor: '#6fa3a0',
    successColor: '#6f9b4c',
    warningColor: '#d99a3d',
    errorColor: '#c05f4a',
  },
  dark: {
    textColor: '#efe6d4',
    backgroundColor: '#2e2a24',
    placeholderColor: '#efe6d466',
    commentColor: '#efe6d4a0',
    primaryColor: '#7eb6dc',
    infoColor: '#8cc0bd',
    successColor: '#9bc27a',
    warningColor: '#ecc070',
    errorColor: '#de8a76',
  },
  fonts: {
    sans: `'Xiaolai SC', 'Klee One', 'Georgia', serif`,
    mono: `'Annotation Mono', monospace`,
  },
  cssVars: {
    '--r-common-stroke-width': '2px',
    '--r-common-box-padding-block': '0.6em',
    '--r-common-box-padding-inline': 'calc(1em + 8px)',
  },
  graphics: {
    roughness: 0.9,
    bowing: 0.6,
    fillStyle: 'zigzag',
    hachureAngle: -30,
    hachureGap: 7,
    fillWeight: 1.2,
  },
  componentGraphics: [
    {
      include: ['button', 'box'],
      options: {
        roughness: 0.75,
        bowing: 0.5,
      },
    },
  ],
  surface: {
    light: {
      backgroundColor: '#f4ecd8',
      backgroundImage: [
        'radial-gradient(circle at 15% 10%, rgba(255, 249, 230, 0.9), transparent 45%)',
        'radial-gradient(circle at 85% 0%, rgba(164, 204, 224, 0.45), transparent 40%)',
        'radial-gradient(circle at 50% 100%, rgba(168, 191, 124, 0.28), transparent 55%)',
      ].join(', '),
    },
    dark: {
      backgroundColor: '#2e2a24',
      backgroundImage: [
        'radial-gradient(circle at 20% 10%, rgba(120, 150, 180, 0.28), transparent 45%)',
        'radial-gradient(circle at 80% 0%, rgba(236, 192, 112, 0.16), transparent 40%)',
        'radial-gradient(circle at 50% 100%, rgba(120, 145, 90, 0.2), transparent 55%)',
      ].join(', '),
    },
  },
}

export const pencilTheme: ThemeDefinition = {
  name: 'pencil',
  label: 'Pencil',
  tokens: {
    light: {
      cardSurface: 'rgba(255, 255, 255, 0.3)',
      controlSurface: 'rgba(255, 255, 255, 0.3)',
      hoverSurface: 'rgba(0, 0, 0, 0.04)',
      border: 'transparent',
      borderWidth: '0px',
      radius: '0px',
      controlRadius: '0px',
      shadow: 'inset 0 0 8px rgba(70, 70, 70, 0.06)',
      controlShadow: 'inset 0 0 8px rgba(70, 70, 70, 0.06)',
      track: 'rgba(70, 70, 70, 0.3)',
      graphics: 'inline',
    },
    dark: {
      cardSurface: 'rgba(255, 255, 255, 0.04)',
      controlSurface: 'rgba(255, 255, 255, 0.04)',
      hoverSurface: 'rgba(255, 255, 255, 0.06)',
    },
  },
  light: {
    textColor: '#3a3a3a',
    backgroundColor: '#f7f5f0',
    placeholderColor: '#3a3a3a59',
    commentColor: '#3a3a3a99',
    primaryColor: '#555555',
    infoColor: '#666c70',
    successColor: '#4c5a4c',
    warningColor: '#8a6f2e',
    errorColor: '#9a4034',
  },
  dark: {
    textColor: '#d9d6d0',
    backgroundColor: '#262626',
    placeholderColor: '#d9d6d066',
    commentColor: '#d9d6d0a0',
    primaryColor: '#a8a8a8',
    infoColor: '#9aa3a8',
    successColor: '#9bb09a',
    warningColor: '#c7aa6b',
    errorColor: '#cf8b7f',
  },
  fonts: {
    sans: `'Segoe Print', 'Xiaolai SC', cursive`,
    mono: `'Consolas', 'Annotation Mono', 'Courier New', monospace`,
  },
  graphics: {
    roughness: 2.2,
    bowing: 2.5,
    fillStyle: 'hachure',
    hachureAngle: -41,
    hachureGap: 5,
    maxRandomnessOffset: 3,
  },
  surface: {
    light: {
      backgroundColor: '#f7f5f0',
      backgroundImage: [
        'repeating-linear-gradient(0deg, transparent 0, transparent 23px, rgba(90, 100, 120, 0.12) 23px, rgba(90, 100, 120, 0.12) 24px)',
        'repeating-linear-gradient(90deg, transparent 0, transparent 23px, rgba(90, 100, 120, 0.12) 23px, rgba(90, 100, 120, 0.12) 24px)',
      ].join(', '),
    },
    dark: {
      backgroundColor: '#262626',
      backgroundImage: [
        'repeating-linear-gradient(0deg, transparent 0, transparent 23px, rgba(230, 230, 230, 0.07) 23px, rgba(230, 230, 230, 0.07) 24px)',
        'repeating-linear-gradient(90deg, transparent 0, transparent 23px, rgba(230, 230, 230, 0.07) 23px, rgba(230, 230, 230, 0.07) 24px)',
      ].join(', '),
    },
  },
}

export const metalTheme: ThemeDefinition = {
  name: 'metal',
  label: 'Metal',
  tokens: {
    light: {
      cardSurface: 'linear-gradient(145deg, #f9fbfd, #dce3ea 55%, #eef2f6)',
      controlSurface: 'linear-gradient(180deg, #fff 0%, #edf1f5 100%)',
      buttonSurface: 'linear-gradient(180deg, #f8fafc 0%, #dce3ea 48%, #c5ced8 52%, #edf1f5 100%)',
      hoverSurface: 'rgba(77, 107, 138, 0.08)',
      border: '#8794a2',
      borderWidth: '1px',
      radius: '7px',
      controlRadius: '5px',
      shadow: '0 5px 16px #24364a20, inset 0 1px 0 #fff',
      controlShadow: 'inset 0 1px 3px #24364a1a, 0 1px 2px #24364a14',
      hoverShadow: '0 2px 4px #24364a33',
      track: '#aeb8c3',
      trackChecked: '#6f9abc',
      filledTextShadow: 'none',
      filledText: '#f8fafc',
      filledNeutralSurface: 'var(--r-common-color)',
      filledNeutralText: '#f8fafc',
      hoverTransform: 'translateY(-1px)',
      pressTransform: 'translateY(1px)',
      accent: '#4d6b8a',
      fillStrength: '100%',
      checkedSurface: '#dce9f5',
      checkMark: '"✓"',
      checkMarkColor: '#355a7d',
      switchHandle: '""',
      graphics: 'none',
    },
    dark: {
      cardSurface: 'linear-gradient(145deg, #2a3038, #1c2026 55%, #262c34)',
      controlSurface: 'linear-gradient(180deg, #2c323b, #1f242b)',
      buttonSurface: 'linear-gradient(180deg, #343b45 0%, #242a32 48%, #1d2228 52%, #2b323b 100%)',
      hoverSurface: 'rgba(255, 255, 255, 0.06)',
      border: '#4a5563',
      shadow: '0 5px 16px #00000066, inset 0 1px 0 #ffffff14',
      controlShadow: 'inset 0 1px 3px #0006',
      hoverShadow: '0 2px 4px #0008',
      track: '#3a424d',
      filledNeutralText: '#1c2026',
    },
  },
  light: {
    textColor: '#2b3038',
    backgroundColor: '#e8ecf1',
    placeholderColor: '#2b303859',
    commentColor: '#2b303899',
    primaryColor: '#4d6b8a',
    infoColor: '#5f7d90',
    successColor: '#4f7a63',
    warningColor: '#b08a3e',
    errorColor: '#a8453f',
  },
  dark: {
    textColor: '#d7dee7',
    backgroundColor: '#1c2026',
    placeholderColor: '#d7dee766',
    commentColor: '#d7dee7a0',
    primaryColor: '#8fb2d4',
    infoColor: '#8fb3c2',
    successColor: '#84b49a',
    warningColor: '#d8b56c',
    errorColor: '#d98a82',
  },
  fonts: {
    sans: `'Bahnschrift', 'Segoe UI', 'Microsoft YaHei', sans-serif`,
    mono: `'Annotation Mono', monospace`,
  },
  cssVars: {
    '--r-common-stroke-width': '1.5px',
    '--r-common-box-padding-inline': 'calc(1em + 10px)',
    '--r-button-border-color': '#495563',
    '--r-box-border-color': '#495563',
    '--r-box-fill-color': 'var(--r-element-color)',
  },
  graphics: {
    roughness: 0,
    bowing: 0,
    fillStyle: 'solid',
    maxRandomnessOffset: 0,
  },
  componentGraphics: [
    {
      include: ['button', 'box'],
      options: {
        roughness: 0,
        bowing: 0,
        fillStyle: 'solid',
      },
    },
  ],
  surface: {
    light: {
      backgroundColor: '#e8ecf1',
      backgroundImage: [
        'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.16) 0, rgba(255, 255, 255, 0.16) 1px, rgba(48, 62, 78, 0.025) 1px, rgba(48, 62, 78, 0.025) 2px, transparent 2px, transparent 5px)',
        'linear-gradient(180deg, #f8fafc 0%, #d8e0e8 28%, #f3f6f9 48%, #cbd4de 72%, #e8edf2 100%)',
      ].join(', '),
    },
    dark: {
      backgroundColor: '#1c2026',
      backgroundImage: [
        'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.055) 0, rgba(255, 255, 255, 0.055) 1px, rgba(0, 0, 0, 0.08) 1px, rgba(0, 0, 0, 0.08) 2px, transparent 2px, transparent 5px)',
        'linear-gradient(180deg, #303741 0%, #20262e 30%, #343c46 50%, #181d23 76%, #282f38 100%)',
      ].join(', '),
    },
  },
}

export const celTheme: ThemeDefinition = {
  name: 'cel',
  label: 'Cel',
  tokens: {
    light: {
      cardSurface: '#fffdf6',
      controlSurface: '#fffdf6',
      buttonSurface: '#fffdf6',
      hoverSurface: 'rgba(47, 111, 237, 0.08)',
      border: '#1d1d24',
      borderWidth: '3px',
      radius: '6px',
      controlRadius: '5px',
      shadow: '5px 5px 0 #1d1d24',
      controlShadow: '2px 2px 0 #1d1d24',
      hoverShadow: '4px 4px 0 #1d1d24',
      track: '#d7d9de',
      trackChecked: '#35a35b',
      filledTextShadow: 'none',
      filledText: '#fffdf6',
      filledNeutralSurface: 'var(--r-common-color)',
      filledNeutralText: '#fffdf6',
      hoverTransform: 'translate(-1px, -1px)',
      pressTransform: 'translate(2px, 2px)',
      accent: 'var(--r-common-primary-color)',
      fillStrength: '100%',
      checkedSurface: 'var(--r-common-primary-color)',
      checkMark: '"✓"',
      checkMarkColor: '#fff',
      switchHandle: '""',
      graphics: 'none',
    },
    dark: {
      cardSurface: '#2b3150',
      controlSurface: '#2b3150',
      buttonSurface: '#2b3150',
      hoverSurface: 'rgba(110, 168, 255, 0.12)',
      border: '#0c0e18',
      shadow: '5px 5px 0 #0c0e18',
      controlShadow: '2px 2px 0 #0c0e18',
      hoverShadow: '4px 4px 0 #0c0e18',
      track: '#4a4f66',
      filledNeutralText: '#1d1d24',
    },
  },
  light: {
    textColor: '#1d1d24',
    backgroundColor: '#fff8ea',
    placeholderColor: '#1d1d2459',
    commentColor: '#1d1d2499',
    primaryColor: '#2f6fed',
    infoColor: '#16a6c9',
    successColor: '#35a35b',
    warningColor: '#f4a723',
    errorColor: '#e23b4e',
  },
  dark: {
    textColor: '#f7f1e3',
    backgroundColor: '#1f2233',
    placeholderColor: '#f7f1e366',
    commentColor: '#f7f1e3a0',
    primaryColor: '#6ea8ff',
    infoColor: '#5fc7e0',
    successColor: '#6fd08c',
    warningColor: '#ffc857',
    errorColor: '#ff7080',
  },
  fonts: {
    sans: `'Trebuchet MS', 'Microsoft YaHei', 'Arial Rounded MT Bold', sans-serif`,
    mono: `'Annotation Mono', monospace`,
  },
  cssVars: {
    '--r-common-stroke-width': '3px',
    '--r-common-emphasized-stroke-width': '4px',
    '--r-common-text-stroke-width': '3px',
    '--r-common-stroke-dash': '6px',
    '--r-common-box-padding-block': '0.55em',
    '--r-common-box-padding-inline': 'calc(1em + 8px)',
    '--r-button-border-color': '#1d1d24',
    '--r-box-border-color': '#1d1d24',
    '--r-box-fill-color': 'var(--r-element-color)',
  },
  graphics: {
    roughness: 0,
    bowing: 0,
    fillStyle: 'solid',
    fillWeight: 1.5,
    maxRandomnessOffset: 0,
  },
  componentGraphics: [
    {
      include: ['button', 'box'],
      options: {
        roughness: 0,
        bowing: 0,
      },
    },
  ],
  surface: {
    light: {
      backgroundColor: '#fff8ea',
      backgroundImage: [
        'radial-gradient(ellipse at 86% 12%, rgba(255, 201, 74, 0.42) 0 8%, transparent 8.5%)',
        'radial-gradient(ellipse at 8% 86%, rgba(86, 185, 218, 0.28) 0 12%, transparent 12.5%)',
        'linear-gradient(180deg, #cbeaff 0%, #edf8ff 48%, #fff4d8 100%)',
      ].join(', '),
    },
    dark: {
      backgroundColor: '#1f2233',
      backgroundImage: [
        'radial-gradient(ellipse at 86% 12%, rgba(255, 200, 87, 0.26) 0 8%, transparent 8.5%)',
        'radial-gradient(ellipse at 8% 86%, rgba(110, 168, 255, 0.22) 0 12%, transparent 12.5%)',
        'linear-gradient(180deg, #222d49 0%, #252b43 48%, #383249 100%)',
      ].join(', '),
    },
  },
}

export const adminTheme: ThemeDefinition = {
  name: 'admin',
  label: 'Admin',
  tokens: {
    light: {
      cardSurface: '#ffffff',
      controlSurface: '#ffffff',
      buttonSurface: '#ffffff',
      hoverSurface: '#f5f5f5',
      border: '#d9d9d9',
      borderWidth: '1px',
      radius: '8px',
      controlRadius: '6px',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02)',
      controlShadow: 'none',
      hoverShadow: 'none',
      track: 'rgba(0, 0, 0, 0.25)',
      trackChecked: 'var(--r-common-primary-color)',
      filledTextShadow: 'none',
      filledText: '#fff',
      filledNeutralSurface: 'var(--r-common-color)',
      filledNeutralText: '#fff',
      accent: 'var(--r-common-primary-color)',
      fillStrength: '100%',
      checkedSurface: 'var(--r-common-primary-color)',
      checkMark: '"✓"',
      checkMarkColor: '#fff',
      switchHandle: '""',
      controlMinBlockSize: '32px',
      graphics: 'none',
    },
    dark: {
      cardSurface: '#1f1f1f',
      controlSurface: '#1f1f1f',
      buttonSurface: '#1f1f1f',
      hoverSurface: '#262626',
      border: '#424242',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.35), 0 1px 6px -1px rgba(0, 0, 0, 0.3)',
      track: 'rgba(255, 255, 255, 0.3)',
      filledNeutralText: '#141414',
    },
  },
  light: {
    textColor: '#1f1f1f',
    backgroundColor: '#f5f5f5',
    placeholderColor: '#00000040',
    commentColor: '#00000073',
    primaryColor: '#1677ff',
    infoColor: '#13c2c2',
    successColor: '#52c41a',
    warningColor: '#faad14',
    errorColor: '#ff4d4f',
  },
  dark: {
    textColor: '#e8e8e8',
    backgroundColor: '#141414',
    placeholderColor: '#ffffff66',
    commentColor: '#ffffff73',
    primaryColor: '#1668dc',
    infoColor: '#13c2c2',
    successColor: '#49aa19',
    warningColor: '#d89614',
    errorColor: '#dc4446',
  },
  fonts: {
    sans: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'`,
    mono: `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`,
    size: '14px',
    lineHeight: '22px',
  },
  cssVars: {
    '--r-common-stroke-width': '1px',
    '--r-common-emphasized-stroke-width': '1px',
    '--r-common-box-padding-block': '5px',
    '--r-common-box-padding-inline': '15px',
    '--r-common-line-height': '22px',
  },
  graphics: {
    roughness: 0,
    bowing: 0,
    fillStyle: 'solid',
    maxRandomnessOffset: 0,
  },
  componentGraphics: [
    {
      include: ['button', 'box'],
      options: {
        roughness: 0,
        bowing: 0,
        fillStyle: 'solid',
      },
    },
  ],
  surface: {
    light: {
      backgroundColor: '#f5f5f5',
    },
    dark: {
      backgroundColor: '#141414',
    },
  },
}

export const themeRegistry = reactive(new Map<string, ThemeDefinition>([
  [defaultTheme.name, defaultTheme],
  [paperTheme.name, paperTheme],
  [ghibliTheme.name, ghibliTheme],
  [pencilTheme.name, pencilTheme],
  [metalTheme.name, metalTheme],
  [celTheme.name, celTheme],
  [adminTheme.name, adminTheme],
]))

export const activeThemeName = ref('default')

const themeStorageKey = 'roughness-theme'
const appliedDocumentVars = new Set<string>()
const appliedDocumentSurface = new Set<string>()
const appliedBodySurface = new Set<string>()
let globalThemeReady = false

/** Define a reusable theme definition. */
export function defineTheme(theme: ThemeDefinition) {
  return theme
}

/** Register a theme so that it can be referenced by its name. */
export function registerTheme(theme: ThemeDefinition) {
  themeRegistry.set(theme.name, theme)
  return theme
}

/** Resolve a theme name or definition into a theme definition. */
export function resolveTheme(theme?: string | ThemeDefinition): ThemeDefinition {
  if (typeof theme === 'object') {
    return theme
  }
  const name = theme ?? activeThemeName.value
  return themeRegistry.get(name) ?? themeRegistry.get('default') ?? defaultTheme
}

/** Resolve the effective palette of a theme for the given color mode. */
export function resolveThemeColors(theme: ThemeDefinition, dark: boolean): Colors {
  const base = dark ? darkColors : lightColors
  const palette = dark
    ? theme.dark ?? theme.light
    : theme.light ?? theme.dark
  return {
    ...base,
    ...palette,
  }
}

/** Resolve all CSS custom properties of a theme for the given color mode. */
export function resolveThemeVars(theme: ThemeDefinition, dark: boolean): Record<string, string> {
  const vars: Record<string, string> = {}
  const colors = resolveThemeColors(theme, dark)
  for (const [key, cssVar] of Object.entries(colorVarMap) as [keyof Colors, string][]) {
    vars[cssVar] = colors[key]
  }
  vars['--r-element-color'] = 'var(--r-common-color)'
  vars['--r-element-font-family'] = 'var(--r-common-font-family)'
  vars['--r-element-font-size'] = 'var(--r-common-font-size)'
  vars['--r-element-line-height'] = 'var(--r-common-line-height)'
  vars['--r-common-small-font-size'] = 'calc(var(--r-common-font-size) - 4px)'
  vars['--r-common-large-font-size'] = 'calc(var(--r-common-font-size) + 4px)'
  vars['--r-common-emphasized-stroke-width'] = 'calc(var(--r-common-stroke-width) + 1px)'
  if (theme.fonts?.sans) {
    vars['--r-common-font-family'] = theme.fonts.sans
  }
  if (theme.fonts?.mono) {
    vars['--r-common-mono-font-family'] = theme.fonts.mono
  }
  if (theme.fonts?.size) {
    vars['--r-common-font-size'] = theme.fonts.size
  }
  if (theme.fonts?.lineHeight) {
    vars['--r-common-line-height'] = theme.fonts.lineHeight
  }
  if (theme.cssVars) {
    Object.assign(vars, theme.cssVars)
  }
  const tokens = resolveThemeTokens(theme, dark)
  for (const [key, value] of Object.entries(tokens) as [keyof ThemeTokens, string][]) {
    vars[themeTokenKeys[key]] = value
  }
  return vars
}

/** Resolve the shape and decoration tokens of a theme for the given color mode. */
export function resolveThemeTokens(theme: ThemeDefinition, dark: boolean): Required<ThemeTokens> {
  return {
    ...neutralThemeTokens,
    ...theme.tokens?.light,
    ...(dark ? theme.tokens?.dark : undefined),
  }
}

/** Resolve the surface styles of a theme for the given color mode. */
export function resolveThemeSurface(theme: ThemeDefinition, dark: boolean): CSSProperties {
  const surface = dark
    ? theme.surface?.dark ?? theme.surface?.light
    : theme.surface?.light ?? theme.surface?.dark
  if (!surface) {
    return {}
  }
  const style: CSSProperties = {}
  if (surface.backgroundColor) {
    style.backgroundColor = surface.backgroundColor
  }
  if (surface.backgroundImage) {
    style.backgroundImage = surface.backgroundImage
  }
  if (surface.backgroundSize) {
    style.backgroundSize = surface.backgroundSize
  }
  if (surface.backgroundRepeat) {
    style.backgroundRepeat = surface.backgroundRepeat
  }
  if (surface.backgroundAttachment) {
    style.backgroundAttachment = surface.backgroundAttachment
  }
  return style
}

/** Resolve the Rough.js graphics configuration of a theme. */
export function getThemeGraphicsConfigs(theme: ThemeDefinition): GraphicsConfig[] {
  const configs: GraphicsConfig[] = []
  if (theme.componentGraphics) {
    configs.push(...theme.componentGraphics)
  }
  if (theme.graphics) {
    configs.push({ options: theme.graphics })
  }
  return configs
}

function hyphenateStyleName(name: string) {
  return name.replace(/[A-Z]/g, matched => `-${matched.toLowerCase()}`)
}

function applyDocumentTheme(theme: ThemeDefinition, dark: boolean) {
  if (typeof document === 'undefined') {
    return
  }
  const root = document.documentElement
  const style = root.style
  for (const key of appliedDocumentVars) {
    style.removeProperty(key)
  }
  appliedDocumentVars.clear()
  for (const key of appliedDocumentSurface) {
    style.removeProperty(key)
  }
  appliedDocumentSurface.clear()
  const vars = resolveThemeVars(theme, dark)
  for (const [key, value] of Object.entries(vars)) {
    style.setProperty(key, value)
    appliedDocumentVars.add(key)
  }
  const surface = resolveThemeSurface(theme, dark)
  const bodyStyle = document.body.style
  for (const key of appliedBodySurface) {
    bodyStyle.removeProperty(key)
  }
  appliedBodySurface.clear()
  for (const [key, value] of Object.entries(surface)) {
    if (value === undefined) {
      continue
    }
    const property = hyphenateStyleName(key)
    style.setProperty(property, String(value))
    appliedDocumentSurface.add(property)
    bodyStyle.setProperty(property, String(value))
    appliedBodySurface.add(property)
  }
  root.dataset.rTheme = theme.name
  root.dataset.rSkin = 'token'
  setThemeGraphicsConfig(getThemeGraphicsConfigs(theme))
}

function ensureGlobalTheme() {
  if (typeof document === 'undefined' || globalThemeReady) {
    return
  }
  globalThemeReady = true
  try {
    const stored = localStorage.getItem(themeStorageKey)
    if (stored && themeRegistry.has(stored)) {
      activeThemeName.value = stored
    }
  } catch {
    // Ignore storage access errors, e.g. privacy mode or blocked storage.
  }
  const root = document.documentElement
  const dark = ref(root.classList.contains('dark'))
  const syncDark = () => {
    dark.value = root.classList.contains('dark')
  }
  new MutationObserver(syncDark).observe(root, {
    attributes: true,
    attributeFilter: ['class'],
  })
  watch(activeThemeName, name => {
    try {
      localStorage.setItem(themeStorageKey, name)
    } catch {
      // Ignore storage access errors, e.g. privacy mode or blocked storage.
    }
  }, { flush: 'sync' })
  watchEffect(() => {
    const theme = resolveTheme(activeThemeName.value)
    applyDocumentTheme(theme, dark.value)
  })
}

/** Access and control the active theme. */
export function useTheme() {
  ensureGlobalTheme()
  const isDark = useDark()
  return {
    themes: computed(() => Array.from(themeRegistry.values())),
    theme: activeThemeName,
    definition: computed(() => resolveTheme(activeThemeName.value)),
    isDark,
    setTheme(name: string) {
      activeThemeName.value = name
    },
    registerTheme,
  }
}

export function useColors() {
  const dark = useDark()
  return computed(() => {
    const theme = resolveTheme(activeThemeName.value)
    return resolveThemeColors(theme, dark.value)
  })
}
