import { debounce } from './timing'

type ResizeCallback = () => void
interface ResizableElement extends Element {
  __resizeListeners__?: ResizeCallback[]
  __resizeObserver__?: ResizeObserver
}

const resizeHandler = (entries: ResizeObserverEntry[]) => {
  for (const entry of entries) {
    const listeners = (entry.target as ResizableElement).__resizeListeners__ || []
    if (listeners.length > 0) {
      listeners.forEach((callback) => { callback() })
    }
  }
}

export const addResizeListener = (element: Element | null | undefined, callback: ResizeCallback) => {
  if (!element) return
  const el = element as ResizableElement
  if (!el.__resizeListeners__) {
    el.__resizeListeners__ = []
    el.__resizeObserver__ = new ResizeObserver(debounce(16, resizeHandler))
    el.__resizeObserver__.observe(el)
  }
  el.__resizeListeners__.push(callback)
}

export const removeResizeListener = (element: Element | null | undefined, callback: ResizeCallback) => {
  const el = element as ResizableElement | null | undefined
  if (!el || !el.__resizeListeners__) return
  const index = el.__resizeListeners__.indexOf(callback)
  if (index !== -1) el.__resizeListeners__.splice(index, 1)
  if (el.__resizeListeners__.length === 0) {
    el.__resizeObserver__?.disconnect()
    delete el.__resizeListeners__
    delete el.__resizeObserver__
  }
}
