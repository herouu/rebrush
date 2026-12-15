import type { InjectionKey, Ref } from 'vue'

export interface MenuContext {
  activeIndex: Ref<string | undefined>,
  isOpen: (index: string) => boolean,
  select: (index: string, indexPath: string[], item: unknown) => void,
  toggle: (index: string) => void,
}

export const menuInjection: InjectionKey<MenuContext> = Symbol('RMenu')
