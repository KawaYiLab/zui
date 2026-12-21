import type { PropType } from 'vue'
import { oneOf } from '@src/utils'

export const modalProps = {
  title: String,
  mode: {
    type: String as PropType<'modal' | 'drawer'>,
    default: 'modal',
    validator: oneOf(['modal', 'drawer'])
  },
  titleEn: String,
  inline: Boolean,
  teleport: {
    type: [String, Boolean],
    default: false
  },
  width: [String, Number],
  mask: {
    type: Boolean,
    default: true
  },
  maskClosable: {
    type: Boolean,
    default: true
  },
  closable: {
    type: Boolean,
    default: true
  },
  fullscreen: Boolean,
  well: {
    type: Boolean,
    default: true
  },
  showFooter: {
    type: Boolean,
    default: true
  },
  escapeFallback: {
    type: Boolean,
    default: true
  },
  scroll: {
    type: Boolean,
    default: true
  },
  showCancel: {
    type: Boolean,
    default: true
  },
  cancelText: String,
  confirmText: String
}

const { mode: _mode, ...drawerOwnProps } = modalProps
export const drawerProps = drawerOwnProps
