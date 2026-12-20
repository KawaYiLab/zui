import { createVNode, render, getCurrentInstance, type AppContext } from 'vue'
import type { ConfirmFn, ConfirmOptions } from '@src/types'
import Confirm from './confirm.vue'

let lastAppContext: AppContext | null = null
let installedAppContext: AppContext | null = null
export const setConfirmAppContext = (ctx: AppContext) => {
  installedAppContext = ctx
}

const openInstances = new Set<() => void>()
const closeAll = () => {
  for (const close of [...openInstances]) close()
}

const openConfirm = (payload: string | ConfirmOptions, appContext: AppContext | null): Promise<boolean> => {
  if (typeof document === 'undefined') return Promise.resolve(false)
  const options: ConfirmOptions = typeof payload === 'string' ? { message: payload } : payload
  const { onCheck, ...props } = options
  return new Promise((resolve) => {
    const container = document.createElement('div')
    const close = () => (vnode.component?.exposed as { close?: () => void } | null)?.close?.()
    const vnode = createVNode(Confirm, {
      ...props,
      onSettle: (confirmed: boolean, checked: boolean) => {
        openInstances.delete(close)
        if (options.checkbox) onCheck?.(checked)
        resolve(confirmed)
      },
      onClosed: () => render(null, container)
    })
    const ctx = appContext || installedAppContext
    if (ctx) vnode.appContext = ctx
    render(vnode, container)
    openInstances.add(close)
  })
}

export const useConfirm = (): ConfirmFn => {
  const appContext = getCurrentInstance()?.appContext || null
  if (appContext) lastAppContext = appContext
  const confirm = ((payload: string | ConfirmOptions) => openConfirm(payload, appContext || lastAppContext)) as ConfirmFn
  confirm.close = closeAll
  return confirm
}
