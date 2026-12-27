import type { App, ComponentPublicInstance } from 'vue'

/**
 * Attribute added to the root element of Rebrush components so that AI agents
 * and browser automation tools can reliably identify components without
 * depending on internal class names.
 */
export const REBRUSH_COMPONENT_ATTRIBUTE = 'data-r-component'

interface ComponentInstanceLike {
  $?: {
    type?: {
      name?: string,
    },
  },
  $options?: {
    name?: string | symbol,
  },
  $el?: unknown,
}

function annotate(instance: ComponentInstanceLike) {
  if (typeof Element === 'undefined') return
  const el = instance.$el
  if (!(el instanceof Element)) return
  const optionName = instance.$options?.name
  const componentName = typeof optionName === 'string'
    ? optionName
    : instance.$?.type?.name
  if (!componentName || !/^R[A-Z]/.test(componentName)) return
  if (el.getAttribute(REBRUSH_COMPONENT_ATTRIBUTE) === componentName) return
  el.setAttribute(REBRUSH_COMPONENT_ATTRIBUTE, componentName)
}

/**
 * Install a global mixin that marks every Rebrush component root with
 * `data-r-component="R..."`. This is automatically installed by the default
 * Rebrush plugin, but can also be called manually when importing components on
 * demand.
 */
export function installRebrushMetadata(app: App) {
  app.mixin({
    mounted() {
      annotate(this as unknown as ComponentPublicInstance)
    },
    updated() {
      annotate(this as unknown as ComponentPublicInstance)
    },
  })
}
