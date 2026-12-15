import type { InjectionKey, Ref } from 'vue'

export const rowGutterInjection: InjectionKey<Ref<number | [number, number]>> = Symbol('RRow#gutter')
