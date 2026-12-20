export const FPS = 60
export const ms = (frame: number) => (frame * 1000) / FPS

export type Track = ReadonlyArray<readonly [number, number]>

export const LAYER_START = 20.6
export const LAYER_GAP = 6
export const LAYER_TRACK: Track = [
  [20.6, 0],
  [21, 0.0063],
  [22, 0.0233],
  [23, 0.0475],
  [24, 0.0814],
  [25, 0.1274],
  [26, 0.1875],
  [27, 0.2645],
  [28, 0.3628],
  [29, 0.4854],
  [30, 0.6302],
  [31, 0.776],
  [32, 0.8811],
  [32.9, 1]
]
export const REVEAL_TRACK: Track = [
  [45.66, 0],
  [46, 0.0499],
  [47, 0.1972],
  [48, 0.3749],
  [49, 0.5358],
  [50, 0.6665],
  [51, 0.7707],
  [52, 0.8516],
  [53, 0.9136],
  [54, 0.9601],
  [55, 0.993],
  [55.25, 1]
]

export const BAND_TRACK: Track = [
  [0, 0],
  [1, 0.607],
  [2, 0.821],
  [3, 0.929],
  [4, 0.964],
  [5, 1],
  [40, 1],
  [41, 0.964],
  [42, 0.821],
  [43, 0.679],
  [44, 0.518],
  [45, 0.357],
  [46, 0.321],
  [47, 0.179],
  [48, 0.036],
  [49, 0]
]

export const STRIPE_TRACK: Track = [
  [2, 0],
  [11, 1],
  [41, 1],
  [42, 0.87],
  [43, 0.7],
  [44, 0.52],
  [45, 0.43],
  [46, 0.26],
  [47, 0]
]

export const TEXT_STEPS: Track = [
  [0, 0],
  [3, 0.84],
  [4, 1],
  [5, 0.79],
  [6, 0.36],
  [7, 0.8],
  [8, 1],
  [9, 0.8],
  [10, 0.8],
  [11, 0.36],
  [12, 0.79],
  [13, 1],
  [31, 0.79],
  [32, 0.38],
  [33, 0.58],
  [35, 0.78],
  [36, 0.98],
  [37, 0.58],
  [38, 0.38],
  [39, 0.76],
  [40, 0.96],
  [41, 0.49],
  [42, 0]
]

export function keyframes(track: Track, toFrame: (value: number) => Keyframe, step = false): { frames: Keyframe[]; delay: number; duration: number } {
  const from = track[0]?.[0] ?? 0
  const to = track[track.length - 1]?.[0] ?? from
  const duration = ms(to - from)
  const frames = track.map(([f, v]) => ({
    ...toFrame(v),
    offset: to === from ? 0 : (f - from) / (to - from),
    ...(step ? { easing: 'steps(1, end)' } : {})
  }))
  return { frames, delay: ms(from), duration }
}
