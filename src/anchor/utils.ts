import type { InjectionKey, Ref } from 'vue'

export interface AnchorContext {
  active: Ref<string>,
  register: (href: string) => void,
  unregister: (href: string) => void,
  scrollTo: (href: string) => void,
}

export const anchorInjection: InjectionKey<AnchorContext> = Symbol('RAnchor')
