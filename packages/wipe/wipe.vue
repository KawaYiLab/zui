<template>
  <div
    ref="root"
    :class="['z-wipe', { 'is-reduced': reduced }]"
    :style="{ '--z-wipe-color': color }"
    :popover="supportsPopover ? 'manual' : undefined"
    aria-hidden="true"
  >
    <div ref="cover" class="z-wipe__cover">
      <div ref="track" class="z-wipe__track">
        <div class="z-wipe__stage">
          <div ref="layer1" class="z-wipe__layer z-wipe__layer--1"></div>
          <div ref="layer2" class="z-wipe__layer z-wipe__layer--2"></div>
          <div ref="layer3" class="z-wipe__layer z-wipe__layer--3"></div>
          <div ref="stripes" class="z-wipe__stripes"></div>
        </div>
      </div>
    </div>
    <div class="z-wipe__band">
      <div ref="bar" class="z-wipe__bar"></div>
      <span v-if="text" ref="label" class="z-wipe__text">{{ text }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { supportsPopover, showPopover, hidePopover } from '@src/utils/popover'
import {
  LAYER_TRACK,
  LAYER_GAP,
  REVEAL_TRACK,
  BAND_TRACK,
  STRIPE_TRACK,
  TEXT_STEPS,
  keyframes,
  ms,
  type Track
} from './timeline'

defineOptions({
  name: 'ZWipe'
})

defineProps({
  text: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: '#606060'
  }
})

const emit = defineEmits<{
  covered: []
  done: []
}>()

const root = ref<HTMLElement>()
const cover = ref<HTMLElement>()
const track = ref<HTMLElement>()
const layer1 = ref<HTMLElement>()
const layer2 = ref<HTMLElement>()
const layer3 = ref<HTMLElement>()
const stripes = ref<HTMLElement>()
const bar = ref<HTMLElement>()
const label = ref<HTMLElement>()

const reduced = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const FADE_MS = 150

const animations: Animation[] = []
let startedAt = 0
let revealing = false
let rest: Promise<unknown> = Promise.resolve()

const shift = (track: Track, frames: number): Track => track.map(([f, v]) => [f + frames, v] as const)

const play = (el: HTMLElement | undefined, track: Track, toFrame: (v: number) => Keyframe, step = false) => {
  if (!el) return null
  const { frames, delay, duration } = keyframes(track, toFrame, step)
  const anim = el.animate(frames, { delay, duration, fill: 'both', easing: 'linear' })
  animations.push(anim)
  return anim
}

const hideAt = (el: HTMLElement | undefined, frame: number) => {
  if (!el) return
  const anim = el.animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { delay: ms(frame), duration: 1, fill: 'forwards' })
  animations.push(anim)
}

const finished = (anim: Animation | null | undefined) => (anim ? anim.finished.catch(() => undefined) : Promise.resolve())

onMounted(() => {
  showPopover(root.value)
  startedAt = performance.now()
  if (reduced) {
    const fade = cover.value?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, fill: 'both' })
    if (fade) animations.push(fade)
    finished(fade).then(() => emit('covered'))
    return
  }
  const toX = (p: number) => ({ transform: `translateX(${(p - 1) * 100}%)` })
  play(layer1.value, LAYER_TRACK, toX)
  play(layer2.value, shift(LAYER_TRACK, LAYER_GAP), toX)
  const last = play(layer3.value, shift(LAYER_TRACK, LAYER_GAP * 2), toX)
  const layerEnd = LAYER_TRACK[LAYER_TRACK.length - 1]?.[0] ?? 0
  hideAt(layer1.value, layerEnd + LAYER_GAP)
  hideAt(layer2.value, layerEnd + LAYER_GAP * 2)
  rest = Promise.all([
    finished(play(bar.value, BAND_TRACK, (v) => ({ transform: `scaleY(${v})` }))),
    finished(play(stripes.value, STRIPE_TRACK, (v) => ({ opacity: v }))),
    finished(play(label.value, TEXT_STEPS, (v) => ({ opacity: v }), true))
  ])
  finished(last).then(() => emit('covered'))
})

const reveal = () => {
  if (revealing) return
  revealing = true
  const el = cover.value
  if (!el) {
    emit('done')
    return
  }
  if (reduced) {
    const fade = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, fill: 'both' })
    animations.push(fade)
    finished(fade).then(() => emit('done'))
    return
  }
  const { frames, delay, duration } = keyframes(REVEAL_TRACK, (q) => ({ transform: `translateX(${q * 100}%)` }))
  const back = frames.map((f) => ({ ...f, transform: String(f.transform).replace('translateX(', 'translateX(-') }))
  const wait = Math.max(0, delay - (performance.now() - startedAt))
  el.classList.add('is-revealing')
  const timing: KeyframeAnimationOptions = { delay: wait, duration, fill: 'both', easing: 'linear' }
  const anim = el.animate(frames, timing)
  animations.push(anim)
  if (track.value) animations.push(track.value.animate(back, timing))
  Promise.all([finished(anim), rest]).then(() => emit('done'))
}

onBeforeUnmount(() => {
  animations.forEach((a) => a.cancel())
  hidePopover(root.value)
})

defineExpose({ reveal })
</script>

<style scoped>
@import './wipe.scss';
</style>
