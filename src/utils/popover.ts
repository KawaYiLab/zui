export const supportsPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype

const isOpen = (el: Element) => {
  try {
    return el.matches(':popover-open')
  } catch {
    return false
  }
}

export function showPopover(el: HTMLElement | null | undefined) {
  if (!supportsPopover || !el || !el.isConnected || isOpen(el)) return
  try {
    el.showPopover()
  } catch {
  }
}

export function hidePopover(el: HTMLElement | null | undefined) {
  if (!supportsPopover || !el || !isOpen(el)) return
  try {
    el.hidePopover()
  } catch {
  }
}

export function trackAnchor(anchor: HTMLElement | null | undefined, floating: HTMLElement | null | undefined): () => void {
  if (!anchor || !floating || typeof window === 'undefined') return () => {}
  let frame = 0
  const update = () => {
    frame = 0
    const rect = anchor.getBoundingClientRect()
    const w = anchor.offsetWidth
    const h = anchor.offsetHeight
    const scale = w ? Math.round((rect.width / w) * 100) / 100 : 1
    const s = floating.style
    s.setProperty('--z-anchor-w', `${w}px`)
    s.setProperty('--z-anchor-h', `${h}px`)
    s.setProperty('--z-anchor-scale', String(Number.isFinite(scale) && scale > 0 ? scale : 1))
    const root = document.documentElement
    s.setProperty('--z-anchor-top', `${rect.top}px`)
    s.setProperty('--z-anchor-bottom', `${rect.bottom}px`)
    s.setProperty('--z-anchor-left', `${rect.left}px`)
    s.setProperty('--z-anchor-right', `${rect.right}px`)
    s.setProperty('--z-viewport-w', `${root.clientWidth}px`)
    s.setProperty('--z-viewport-h', `${root.clientHeight}px`)
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  update()
  window.addEventListener('resize', schedule, { passive: true })
  window.addEventListener('scroll', schedule, { capture: true, passive: true })
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
  observer?.observe(anchor)
  return () => {
    if (frame) cancelAnimationFrame(frame)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('scroll', schedule, { capture: true })
    observer?.disconnect()
  }
}

export function raiseMessages() {
  if (!supportsPopover || typeof document === 'undefined') return
  const host = overlayHost()
  document.querySelectorAll<HTMLElement>('.z-wipe-host').forEach((wrap) => {
    const el = wrap.firstElementChild as HTMLElement | null
    hidePopover(el)
    if (host && wrap.parentNode !== host) host.appendChild(wrap)
    showPopover(el)
  })
  document.querySelectorAll<HTMLElement>('.z-message[popover]').forEach((el) => {
    if (!isOpen(el) || el.classList.contains('hidden')) return
    el.classList.add('is-raised')
    hidePopover(el)
    if (host && el.parentNode !== host) host.appendChild(el)
    showPopover(el)
  })
}

export function isModalOpen(el: Element) {
  try {
    return el.matches(':modal')
  } catch {
    return (el as HTMLDialogElement).open
  }
}

const openModals: HTMLDialogElement[] = []
export function pushModal(el: HTMLDialogElement) {
  const i = openModals.indexOf(el)
  if (i >= 0) openModals.splice(i, 1)
  openModals.push(el)
}
export function removeModal(el: HTMLDialogElement) {
  const i = openModals.indexOf(el)
  if (i >= 0) openModals.splice(i, 1)
}
export function overlayHost(): HTMLElement | null {
  for (let i = openModals.length - 1; i >= 0; i--) {
    const modal = openModals[i]
    if (modal && modal.isConnected && isModalOpen(modal)) return modal
  }
  return typeof document === 'undefined' ? null : document.body
}

export function rehomeMessages(fromEl: HTMLElement | null | undefined) {
  if (!fromEl || typeof document === 'undefined') return
  const host = overlayHost()
  if (!host || host === fromEl) return
  fromEl.querySelectorAll<HTMLElement>(':scope > .z-wipe-host').forEach((wrap) => {
    host.appendChild(wrap)
    showPopover(wrap.firstElementChild as HTMLElement | null)
  })
  fromEl.querySelectorAll<HTMLElement>(':scope > .z-message').forEach((el) => {
    if (el.classList.contains('hidden')) return
    el.classList.add('is-raised')
    host.appendChild(el)
    showPopover(el)
  })
}
