/*! 改编自 Fairy-DSH（Copyright 2026 Chengzhibense，Apache-2.0），见 THIRD_PARTY_NOTICES.md */

export interface HaloLines {
  opacity: number
  d: string
}

let cache: HaloLines[] | undefined

export const haloLines = (): HaloLines[] => {
  if (cache) return cache
  const groups = new Map<number, string>()
  for (let t = 0; t <= 228; t++) {
    const left = (Math.sin(t * 0.082 - 1.1) + 0.55 * Math.sin(t * 0.151 + 2.4) + 1.55) / 3.1
    const right = (Math.sin(t * 0.097 + 2.2) + 0.5 * Math.sin(t * 0.137 - 1.7) + 1.5) / 3
    const brightness = 0.5 + (left + right) * 0.25
    const opacity = Math.max(0.5, Math.min(1, Math.round(brightness * 8) / 8)) * 0.75
    const start = 80 - (158 + left * 56)
    const length = 316 + (left + right) * 56
    groups.set(opacity, `${groups.get(opacity) ?? ''}M${start.toFixed(2)} ${(t - 33.75).toFixed(2)}h${length.toFixed(2)}`)
  }
  return (cache = [...groups].map(([opacity, d]) => ({ opacity, d })))
}
