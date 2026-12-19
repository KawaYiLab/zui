import type { InjectionKey, Ref } from 'vue'

export interface MenuContext {
  active: Ref<string | number | undefined>
  handleItemClick: (name: string | number) => void
}
export const menuContextKey: InjectionKey<MenuContext> = Symbol('menuContextKey')
