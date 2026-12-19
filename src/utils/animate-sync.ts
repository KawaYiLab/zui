const SYNC_ANIMATIONS = new Set([
  'z_ani_background', 'z_ani_border_color', 'z_ani_color', 'z_ani_outline_color',
  'z_ani_size', 'z_ani_skew_size', 'z_ani_outline_size',
  'z_light'
])

const alignAnimation = (animation: Animation) => {
  if (!SYNC_ANIMATIONS.has((animation as CSSAnimation).animationName)) return
  const now = document.timeline.currentTime
  if (now === null) return
  animation.currentTime = now
}

const pendingTargets = new Set<Element>()
let flushScheduled = false

const flush = () => {
  flushScheduled = false
  pendingTargets.forEach((target) => {
    if (target.isConnected) target.getAnimations({ subtree: true }).forEach(alignAnimation)
  })
  pendingTargets.clear()
}

const onAnimationStart = (e: AnimationEvent) => {
  if (!SYNC_ANIMATIONS.has(e.animationName) || !(e.target instanceof Element)) return
  pendingTargets.add(e.target)
  if (flushScheduled) return
  flushScheduled = true
  requestAnimationFrame(flush)
}

let started = false

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const startAnimationSync = () => {
  if (typeof document === 'undefined') return
  if (prefersReducedMotion()) return
  if (started) return
  started = true
  document.addEventListener('animationstart', onAnimationStart, true)
  document.getAnimations().forEach(alignAnimation)
}

export const stopAnimationSync = () => {
  if (!started) return
  started = false
  document.removeEventListener('animationstart', onAnimationStart, true)
  pendingTargets.clear()
}
