type CloseFn = () => void
const closeFns = new Set<CloseFn>()

export function registerDropdown(closeFn: CloseFn) {
  closeFns.add(closeFn)
  return () => {
    closeFns.delete(closeFn)
  }
}

export function closeAllDropdownsExcept(exceptCloseFn: CloseFn) {
  closeFns.forEach((fn) => {
    if (fn !== exceptCloseFn) {
      try {
        fn()
      } catch {
      }
    }
  })
}

function isContainingBlock(el: Element | null) {
  if (!el) return false
  const style = window.getComputedStyle(el)
  return (
    style.position !== 'static' ||
    style.transform !== 'none' ||
    style.filter !== 'none' ||
    style.perspective !== 'none' ||
    style.clipPath !== 'none' ||
    style.contain.includes('paint') ||
    style.contain.includes('layout') ||
    style.containerType !== 'normal'
  )
}

export function getClippingAncestor(el: Element | null | undefined): HTMLElement | null {
  let ancestor = el?.parentElement
  while (ancestor && ancestor !== document.body) {
    const style = window.getComputedStyle(ancestor)
    if (
      style.overflowY !== 'visible' &&
      isContainingBlock(ancestor)
    ) {
      return ancestor
    }
    ancestor = ancestor.parentElement
  }
  return null
}
