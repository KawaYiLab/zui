import type { VNodeChild } from 'vue'

export type ZenlessSize = 'extra' | 'large' | 'small' | 'mini'
export type ZenlessColor =
  | 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info'
  | 'ether' | 'fire' | 'electric' | 'ice' | 'physical'

export interface ZenlessLocaleData {
  modal: { cancel: string; confirm: string }
  pagination: { prev: string; next: string; label?: string }
  select: { empty: string; noMatch?: string }
  table: { empty: string }
  a11y?: {
    clear: string
    showPassword: string
    hidePassword: string
    close: string
    backtop: string
    loading?: string
  }
}

export interface ZenlessLocale {
  name: string
  data: ZenlessLocaleData
}

export interface ZenlessInstallOptions {
  isBold?: boolean
  isItalic?: boolean
  locale?: ZenlessLocale
}

export interface ZenlessContext {
  isBold: boolean
  isItalic: boolean
  locale: ZenlessLocale
}

export interface MessageOptions {
  message: string | (() => VNodeChild)
  type?: 'warning' | 'error'
  duration?: number
  placement?: 'top' | 'bottom'
  key?: string
  customClass?: string
  icon?: string | false
  onClose?: () => void
}

export type MessageClose = () => void

export interface MessageFn {
  (payload: string | MessageOptions, type?: MessageOptions['type']): MessageClose
  warning(message: string | MessageOptions): MessageClose
  error(message: string | MessageOptions): MessageClose
}

export type ConfirmType = 'band' | 'dialog'

export interface ConfirmOptions {
  type?: ConfirmType
  title?: string
  message: string | (() => VNodeChild)
  confirmText?: string
  cancelText?: string
  showCancel?: boolean
  danger?: boolean
  checkbox?: string
  checked?: boolean
  onCheck?: (checked: boolean) => void
  width?: string | number
  customClass?: string
  maskClosable?: boolean
}

export interface ConfirmFn {
  (options: string | ConfirmOptions): Promise<boolean>
  close: () => void
}

export interface WipeOptions {
  text?: string
  color?: string
  onCovered?: () => unknown
}

export type WipeFn = (options?: string | WipeOptions) => Promise<void>
