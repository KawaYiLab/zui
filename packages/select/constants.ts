import type { InjectionKey, Ref } from 'vue'

export type SelectValue = string | number | boolean
export interface SelectContext {
  selected: Ref<SelectValue | undefined>
  options: Ref<Record<string, SelectValue>>
  matchesQuery: (label: SelectValue) => boolean
}
export const selectContextKey: InjectionKey<SelectContext> = Symbol('selectContextKey')
