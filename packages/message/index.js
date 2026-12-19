import { createVNode, render, getCurrentInstance } from 'vue'
import zenlessCtx from '../context'
import ZMessage from './message.vue'

ZMessage.install = function(app) {
  app.component(ZMessage.name, ZMessage)
}

const MAX_VISIBLE = 4
const LEAVE_FALLBACK_MS = 450
const LOOP_TAIL_MS = 1000
const stacks = { top: [], bottom: [] }

const reflow = (active) => {
  active.forEach((item, index) => {
    item.el.style.setProperty('--z-message-index', String(index))
  })
}

const removeItem = (item) => {
  const active = stacks[item.placement]
  const index = active.indexOf(item)
  if (index > -1) active.splice(index, 1)
  reflow(active)
}

let lastAppContext = null

const createMessage = (payload, type, appContext = lastAppContext) => {
  if (typeof document === 'undefined') return () => {}
  let message = ''
  let duration = 3000
  let durationSet = false
  let placement = 'top'
  let key = null
  let customClass = ''
  let onClose = null
  let icon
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
  const renderContent = typeof message === 'function' ? message : null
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

  let extendForLoop = () => {}
  const vnode = createVNode(
    ZMessage,
    { message: renderContent ? '' : message, type, placement, icon, onLoop: (ms) => extendForLoop(ms) },
    renderContent ? { default: renderContent } : null
  )
  if (appContext) vnode.appContext = appContext
  const container = document.createElement('div')
  render(vnode, container)

  const msgElm = container.firstElementChild
  if (zenlessCtx.value.isBold) {
    msgElm.classList.add('is-bold')
  }
  if (zenlessCtx.value.isItalic) {
    msgElm.classList.add('is-italic')
  }
  if (customClass) msgElm.classList.add(...customClass.split(/\s+/).filter(Boolean))
  if (typeof message === 'string') msgElm.title = message

  const item = { el: msgElm, identity, type, placement, leaving: false, close: null, restart: null, onCloses: onClose ? [onClose] : [] }
  let timer = null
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
    const onEnd = (e) => {
      if (e.target === msgElm && e.animationName.includes('z_ani_msg_size_reverse')) finish()
    }
    msgElm.addEventListener('animationend', onEnd)
    setTimeout(finish, LEAVE_FALLBACK_MS)
  }

  const start = (ms) => {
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
  document.body.appendChild(msgElm)

  while (active.length > MAX_VISIBLE) {
    active[0].close()
  }

  start(duration)
  return close
}
const withHelpers = (fn) => {
  fn.warning = (message) => fn(message, 'warning')
  fn.error = (message) => fn(message, 'error')
  return fn
}
withHelpers(createMessage)

export const useMessage = () => {
  const appContext = getCurrentInstance()?.appContext || null
  if (!appContext) return createMessage
  lastAppContext = appContext
  return withHelpers((payload, type) => createMessage(payload, type, appContext))
}
export default ZMessage
