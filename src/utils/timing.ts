export function throttle<A extends unknown[]>(delay: number, fn: (...args: A) => void) {
  let last = 0
  let timer: ReturnType<typeof setTimeout> | null = null
  let lastArgs: A | null = null
  const run = () => {
    timer = null
    last = Date.now()
    if (lastArgs) fn(...lastArgs)
    lastArgs = null
  }
  const throttled = (...args: A) => {
    const elapsed = Date.now() - last
    lastArgs = args
    if (elapsed >= delay && !timer) {
      run()
    } else if (!timer) {
      timer = setTimeout(run, Math.max(delay - elapsed, 0))
    }
  }
  throttled.cancel = () => {
    if (timer) clearTimeout(timer)
    timer = null
    lastArgs = null
  }
  return throttled
}

export function debounce<A extends unknown[]>(delay: number, fn: (...args: A) => void) {
  let timer: ReturnType<typeof setTimeout> | null = null
  const debounced = (...args: A) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      fn(...args)
    }, delay)
  }
  debounced.cancel = () => {
    if (timer) clearTimeout(timer)
    timer = null
  }
  return debounced
}
