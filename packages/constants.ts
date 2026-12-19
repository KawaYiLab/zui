import type { InjectionKey } from 'vue'
import type { ZenlessColor, ZenlessContext, ZenlessSize } from '@src/types'

export const zenlessContextKey: InjectionKey<ZenlessContext> = Symbol('zenlessContextKey')

export const zenlessSizes: readonly ZenlessSize[] = ['extra', 'large', 'small', 'mini']

export const zenlessColors: readonly ZenlessColor[] = ['default', 'primary', 'success', 'danger', 'warning', 'info', 'ether', 'fire', 'electric', 'ice', 'physical']
