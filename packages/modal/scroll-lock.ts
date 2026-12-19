import getScrollbarWidth from '@src/utils/scrollbar-width'

let count = 0
let saved: { overflow: string; paddingRight: string } | null = null

export const lockScroll = () => {
  if (typeof document === 'undefined') return
  count += 1
  if (count > 1) return
  const body = document.body
  const hasScrollbar = window.innerWidth > document.documentElement.clientWidth
  saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight }
  if (hasScrollbar) {
    const current = parseFloat(window.getComputedStyle(body).paddingRight) || 0
    body.style.paddingRight = `${current + getScrollbarWidth()}px`
  }
  body.style.overflow = 'hidden'
}

export const unlockScroll = () => {
  if (typeof document === 'undefined' || count === 0) return
  count -= 1
  if (count > 0 || !saved) return
  document.body.style.overflow = saved.overflow
  document.body.style.paddingRight = saved.paddingRight
  saved = null
}
