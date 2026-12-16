import parseUnit from 'parse-unit'
import { useTriggerable } from './utils'

const PIXELS_PER_INCH = 96

function getStylePixelValue(element: Element, property: string) {
  if (typeof document === 'undefined') return null
  const value = parseFloat(getComputedStyle(element).getPropertyValue(property))
  return isNaN(value) ? null : value
}

// Measuring the size of a unit requires a real element in the document, so it
// must never run at module scope (SSR would crash on `document`).
function getUnitSize(unit: string, element: Element) {
  if (typeof document === 'undefined') return null
  const probe = document.createElement('div')
  probe.style.height = `128${unit}`
  probe.style.position = 'absolute'
  probe.style.visibility = 'hidden'
  element.appendChild(probe)
  const size = getStylePixelValue(probe, 'height')
  element.removeChild(probe)
  return size === null ? null : size / 128
}

function getPixelsPerUnit(unit: string, element: Element): number | null {
  switch (unit) {
    case '%':
      return (element as HTMLElement).clientHeight / 100
    case 'ch':
    case 'ex':
      return getUnitSize(unit, element)
    case 'em':
      return getStylePixelValue(element, 'font-size')
    case 'rem':
      return getStylePixelValue(document.documentElement, 'font-size')
    case 'vw':
      return typeof window === 'undefined' ? null : window.innerWidth / 100
    case 'vh':
      return typeof window === 'undefined' ? null : window.innerHeight / 100
    case 'vmin':
      return typeof window === 'undefined' ? null : Math.min(window.innerWidth, window.innerHeight) / 100
    case 'vmax':
      return typeof window === 'undefined' ? null : Math.max(window.innerWidth, window.innerHeight) / 100
    case 'in':
      return PIXELS_PER_INCH
    case 'cm':
      return PIXELS_PER_INCH / 2.54
    case 'mm':
      return PIXELS_PER_INCH / 25.4
    case 'pt':
      return PIXELS_PER_INCH / 72
    case 'pc':
      return PIXELS_PER_INCH / 6
    case 'px':
      return 1
    default:
      return null
  }
}

function toPX(value: string, element: Element) {
  if (typeof document === 'undefined') return null
  const parts = parseUnit(String(value).trim().toLowerCase())
  if (isNaN(parts[0]) || !parts[1]) return null
  const pixelsPerUnit = getPixelsPerUnit(parts[1], element)
  return pixelsPerUnit === null ? null : parts[0] * pixelsPerUnit
}

function transformValueToLength(element: Element, value: string) {
  const parts = parseUnit(value)
  if (!isNaN(parts[0]) && !parts[1]) return parts[0]
  // Prefer width-based percentage
  if (parts[1] === '%') return element.clientWidth * parts[0] / 100
  return toPX(value, element)
}

export function getProperty(element: Element, property: string) {
  return getComputedStyle(element).getPropertyValue(property)
}

export function getIntegerProperty(element: Element, property: string) {
  const value = getProperty(element, property)
  const integer = parseInt(value, 10)
  return isNaN(integer) ? null : integer
}

export function getLengthProperty(element: Element, property: string) {
  const value = getProperty(element, property)
  return transformValueToLength(element, value)
}

export function getLengthPropertyAsArray(element: Element, property: string) {
  const value = getProperty(element, property)
  const values = value.split(/[,\s]+/).map(part => transformValueToLength(element, part))
  if (values.length === 1 && values[0] === null) return null
  return values
}

export function useTransitionListener(pseudoElement?: string) {
  const { track, trigger } = useTriggerable()
  const listener = function (event: TransitionEvent) {
    if (typeof pseudoElement === 'string' && event.pseudoElement !== pseudoElement) return
    trigger()
  }
  return { track, listener }
}
