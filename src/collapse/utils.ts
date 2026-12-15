import type { ComputedRef, InjectionKey } from 'vue'
import type { RValueOrKey } from '../common/key'

export interface CollapseContext {
  activeNames: ComputedRef<RValueOrKey[]>,
  toggle: (name: RValueOrKey) => void,
}

export const collapseInjection: InjectionKey<CollapseContext> = Symbol('RCollapse')
