import type { ComputedRef, InjectionKey } from 'vue'

export type DropdownTrigger = 'hover' | 'click'
export type DropdownDirection = 'auto' | 'up' | 'down'
export type DropdownAlign = 'start' | 'end'
export type DropdownPopupRole = 'menu' | 'listbox'
export type DropdownCommand = string | number | boolean

export interface DropdownContext {
  handleItemClick: (command: DropdownCommand, viaKeyboard?: boolean) => void
  popupRole: ComputedRef<DropdownPopupRole>
}

export const dropdownTriggers: readonly DropdownTrigger[] = ['hover', 'click']
export const dropdownContextKey: InjectionKey<DropdownContext> = Symbol('dropdownContextKey')
