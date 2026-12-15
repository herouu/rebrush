import type { InjectionKey } from 'vue'

export interface DropdownContext {
  close: () => void,
  handleClick: (command: string | number | object | undefined, event: MouseEvent) => void,
}

export const dropdownInjection: InjectionKey<DropdownContext> = Symbol('RDropdown')
