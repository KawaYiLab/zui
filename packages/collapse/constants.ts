import type { InjectionKey, Ref } from 'vue'

export type CollapseName = string | number
export interface CollapseContext {
  plain: Ref<boolean>
  activeItems: Ref<CollapseName[]>
  handleItemClick: (name: CollapseName) => void
}
export const collapseContextKey: InjectionKey<CollapseContext> = Symbol('collapseContextKey')
