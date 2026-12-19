import type { InjectionKey, Ref, Slots } from 'vue'

export type TabsPlacement = 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
export const tabsPlacements: readonly TabsPlacement[] = [
  'top', 'bottom', 'top-left', 'top-right', 'bottom-left', 'bottom-right'
]

export type TabName = string | number
export interface TabPanelEntry {
  uid: number
  getEl: () => Node | null
  slots: Slots
  props: { label?: string; name?: TabName; disabled: boolean; lazy: boolean }
  name: TabName
  active: boolean
}
export interface TabsContext {
  uid: string
  active: Ref<TabName | undefined>
  panels: Ref<TabPanelEntry[]>
  addPanelItem: (panel: TabPanelEntry) => void
  removePanelItem: (panel: TabPanelEntry) => void
  handleItemClick: (panel: TabPanelEntry) => void
}
export const tabsContextKey: InjectionKey<TabsContext> = Symbol('tabsContextKey')
