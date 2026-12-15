import type { InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface ConfigProviderContext {
  size?: Ref<'small' | 'large' | 'medium' | (string & {}) | undefined>,
  locale?: Ref<string | undefined>,
  zIndex?: Ref<number | undefined>,
}

export const configProviderInjection: InjectionKey<ConfigProviderContext> = Symbol('RConfigProvider')

export function useConfigProvider() {
  return inject(configProviderInjection, undefined)
}
