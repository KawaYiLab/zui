import { createVNode, render, getCurrentInstance, type AppContext, type VNodeChild } from 'vue'
import { showPopover, overlayHost } from '@src/utils/popover'
import { withInstall } from '@src/utils/install'
import type { MessageClose, MessageFn, MessageOptions } from '@src/types'
import { getFallbackContext } from '../context'
import { zenlessContextKey } from '../constants'
import Message from './message.vue'

const ZMessage = withInstall(Message)

type Placement = NonNullable<MessageOptions['placement']>
interface MessageItem {
  el: HTMLElement
  identity: unknown
  type: MessageOptions['type']
  placement: Placement
  leaving: boolean
  close: MessageClose
  restart: () => void
  onCloses: (() => void)[]
}

const MAX_VISIBLE = 4
const LEAVE_FALLBACK_MS = 450
const LOOP_TAIL_MS = 1000
const stacks: Record<Placement, MessageItem[]> = { top: [], bottom: [] }

const reflow = (active: MessageItem[]) => {
  active.forEach((item, index) => {
    item.el.style.setProperty('--z-message-index', String(index))
  })
}

const removeItem = (item: MessageItem) => {
  const active = stacks[item.placement]
  const index = active.indexOf(item)
  if (index > -1) active.splice(index, 1)
  reflow(active)
}

let lastAppContext: AppContext | null = null

const createMessage = (
  payload: string | MessageOptions,
  type?: MessageOptions['type'],
  appContext: AppContext | null = lastAppContext
): MessageClose => {
  if (typeof document === 'undefined') return () => {}
  let message: MessageOptions['message'] = ''
  let duration = 3000
  let durationSet = false
  let placement: Placement = 'top'
  let key: string | null = null
  let customClass = ''
  let onClose: (() => void) | null = null
  let icon: MessageOptions['icon']
  if (typeof payload === 'string') {
    message = payload
  } else if (payload && typeof payload === 'object') {
    message = payload.message
    !type && payload.type && (type = payload.type)
    if (payload.duration != null && Number.isFinite(+payload.duration)) {
      duration = +payload.duration
      durationSet = true
    }
    payload.placement === 'bottom' && (placement = 'bottom')
    payload.key != null && (key = payload.key)
    payload.customClass && (customClass = payload.customClass)
    typeof payload.onClose === 'function' && (onClose = payload.onClose)
    payload.icon !== undefined && (icon = payload.icon)
  }
  const renderContent: (() => VNodeChild) | null = typeof message === 'function' ? message : null
  const identity = key ?? message
  const active = stacks[placement]

  const duplicate = active.find((item) => item.identity === identity && item.type === type && !item.leaving)
  if (duplicate) {
    onClose && duplicate.onCloses.push(onClose)
    duplicate.restart()
    duplicate.el.classList.remove('is-bump')
    void duplicate.el.offsetWidth
    duplicate.el.classList.add('is-bump')
    return duplicate.close
  }

  let extendForLoop: (ms: number) => void = () => {}
  const vnode = createVNode(
    ZMessage,
    { message: renderContent ? '' : message, type, placement, icon, onLoop: (ms: number) => extendForLoop(ms) },
    renderContent ? { default: renderContent } : null
  )
  if (appContext) vnode.appContext = appContext
  const container = document.createElement('div')
  render(vnode, container)

  const msgElm = container.firstElementChild as HTMLElement
  const provides = appContext?.provides as Record<symbol, unknown> | undefined
  const zenlessCtx = (provides?.[zenlessContextKey as symbol] as ReturnType<typeof getFallbackContext> | undefined) ?? getFallbackContext()
  if (zenlessCtx.isBold) {
    msgElm.classList.add('is-bold')
  }
  if (zenlessCtx.isItalic) {
    msgElm.classList.add('is-italic')
  }
  if (customClass) msgElm.classList.add(...customClass.split(/\s+/).filter(Boolean))
  if (typeof message === 'string') msgElm.title = message

  const item: MessageItem = { el: msgElm, identity, type, placement, leaving: false, close: () => {}, restart: () => {}, onCloses: onClose ? [onClose] : [] }
  let timer: ReturnType<typeof setTimeout> | undefined
  let startedAt = 0
  let remaining = duration
  let fullDuration = duration
  let paused = false

  const destroy = () => {
    if (msgElm.parentNode) msgElm.parentNode.removeChild(msgElm)
    render(null, container)
    item.onCloses.splice(0).forEach((fn) => fn())
  }

  const close = () => {
    if (item.leaving) return
    item.leaving = true
    clearTimeout(timer)
    removeItem(item)
    msgElm.classList.add('hidden')
    let done = false
    const finish = () => {
      if (done) return
      done = true
      msgElm.removeEventListener('animationend', onEnd)
      destroy()
    }
    const onEnd = (e: AnimationEvent) => {
      if (e.target === msgElm && e.animationName.includes('z_ani_msg_size_reverse')) finish()
    }
    msgElm.addEventListener('animationend', onEnd)
    setTimeout(finish, LEAVE_FALLBACK_MS)
  }

  const start = (ms: number) => {
    clearTimeout(timer)
    if (!(duration > 0)) return
    startedAt = Date.now()
    remaining = ms
    timer = setTimeout(close, ms)
  }
  const restart = () => {
    if (item.leaving) return
    start(fullDuration)
  }
  extendForLoop = (ms) => {
    if (durationSet || !(duration > 0) || item.leaving) return
    const delta = ms + LOOP_TAIL_MS - fullDuration
    if (delta <= 0) return
    fullDuration += delta
    if (paused) remaining += delta
    else start(Math.max(remaining - (Date.now() - startedAt), 0) + delta)
  }

  msgElm.addEventListener('mouseenter', () => {
    if (item.leaving) return
    clearTimeout(timer)
    paused = true
    remaining = Math.max(remaining - (Date.now() - startedAt), 0)
  })
  msgElm.addEventListener('mouseleave', () => {
    if (item.leaving) return
    paused = false
    start(Math.max(remaining, 1000))
  })

  item.close = close
  item.restart = restart
  active.push(item)
  reflow(active)
  msgElm.setAttribute('popover', 'manual')
  ;(overlayHost() || document.body).appendChild(msgElm)
  showPopover(msgElm)

  while (active.length > MAX_VISIBLE) {
    active[0]?.close()
  }

  start(duration)
  return close
}
const withHelpers = (fn: (payload: string | MessageOptions, type?: MessageOptions['type']) => MessageClose): MessageFn => {
  const helped = fn as MessageFn
  helped.warning = (message) => fn(message, 'warning')
  helped.error = (message) => fn(message, 'error')
  return helped
}
const defaultMessage = withHelpers(createMessage)

export const useMessage = (): MessageFn => {
  const appContext = getCurrentInstance()?.appContext || null
  if (!appContext) return defaultMessage
  lastAppContext = appContext
  return withHelpers((payload, type) => createMessage(payload, type, appContext))
}
export default ZMessage
