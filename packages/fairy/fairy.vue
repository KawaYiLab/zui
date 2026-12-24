<template>
  <span
    :class="['z-fairy', `z-fairy--${state}`, { 'is-interactive': interactive }]"
    :style="size === undefined ? undefined : { '--z-fairy-size': toCssLength(size) }"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    @click="interactive && interfere(randomMode(), 260)"
    @mouseenter="interactive && !mode && interfere('tear', 160)"
  >
    <template v-if="!simple">
      <svg class="z-fairy__pulse" viewBox="-160 -160 480 480">
        <g class="z-fairy__pulse-ring" fill="none" stroke="#f4fdff">
          <circle cx="80" cy="80" r="52" stroke-width="20" stroke-opacity="0.05" />
          <circle cx="80" cy="80" r="52" stroke-width="16" stroke-opacity="0.06" />
          <circle cx="80" cy="80" r="52" stroke-width="12" stroke-opacity="0.08" />
          <circle cx="80" cy="80" r="52" stroke-width="8" stroke-opacity="0.1" />
        </g>
      </svg>

      <svg class="z-fairy__halo" viewBox="-180 -70 520 320" preserveAspectRatio="none">
        <defs>
          <radialGradient
            :id="`${id}-halo-fade`"
            gradientUnits="userSpaceOnUse"
            color-interpolation="linearRGB"
            cx="80"
            cy="80"
            r="124"
          >
            <stop offset="0.44" stop-color="#000" />
            <stop offset="0.45" stop-color="#fff" stop-opacity="0.08" />
            <stop offset="0.46" stop-color="#fff" stop-opacity="0.3" />
            <stop offset="0.47" stop-color="#fff" stop-opacity="0.65" />
            <stop offset="0.48" stop-color="#fff" />
            <stop offset="0.52" stop-color="#fff" stop-opacity="0.72" />
            <stop offset="0.56" stop-color="#fff" stop-opacity="0.56" />
            <stop offset="0.6" stop-color="#fff" stop-opacity="0.44" />
            <stop offset="0.65" stop-color="#fff" stop-opacity="0.3" />
            <stop offset="0.71" stop-color="#fff" stop-opacity="0.19" />
            <stop offset="0.77" stop-color="#fff" stop-opacity="0.135" />
            <stop offset="0.83" stop-color="#fff" stop-opacity="0.09" />
            <stop offset="0.89" stop-color="#fff" stop-opacity="0.058" />
            <stop offset="0.94" stop-color="#000" stop-opacity="0.02" />
            <stop offset="1" stop-color="#000" />
          </radialGradient>
          <mask
            :id="`${id}-halo-mask`"
            maskUnits="userSpaceOnUse"
            x="-260"
            y="-120"
            width="680"
            height="440"
          >
            <rect x="-260" y="-120" width="680" height="440" :fill="`url(#${id}-halo-fade)`" />
          </mask>
        </defs>
        <g :mask="`url(#${id}-halo-mask)`" fill="none" stroke="#c9f8ff" stroke-width="0.62">
          <path v-for="line in haloLines()" :key="line.opacity" :d="line.d" :opacity="line.opacity" />
        </g>
      </svg>
    </template>

    <svg class="z-fairy__main" viewBox="0 0 160 160">
      <defs>
        <linearGradient :id="`${id}-disc`" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stop-color="#4053f0" />
          <stop offset="0.54" stop-color="#3045dc" />
          <stop offset="1" stop-color="#3d50c8" />
        </linearGradient>
        <radialGradient :id="`${id}-disc-glow`" gradientUnits="userSpaceOnUse" cx="80" cy="80" r="79">
          <stop offset="0.8" stop-color="#c9f8ff" stop-opacity="0" />
          <stop offset="0.84" stop-color="#c9f8ff" stop-opacity="0.1" />
          <stop offset="0.868" stop-color="#c9f8ff" stop-opacity="0.28" />
          <stop offset="0.9" stop-color="#c9f8ff" stop-opacity="0.18" />
          <stop offset="0.95" stop-color="#c9f8ff" stop-opacity="0.06" />
          <stop offset="1" stop-color="#c9f8ff" stop-opacity="0" />
        </radialGradient>
        <radialGradient :id="`${id}-sclera-glow`" gradientUnits="userSpaceOnUse" cx="80" cy="80" r="56">
          <stop offset="0.82" stop-color="#fff" stop-opacity="0" />
          <stop offset="0.864" stop-color="#fff" stop-opacity="0.22" />
          <stop offset="0.875" stop-color="#fff" stop-opacity="0.28" />
          <stop offset="0.89" stop-color="#fff" stop-opacity="0.19" />
          <stop offset="0.91" stop-color="#fff" stop-opacity="0.11" />
          <stop offset="0.94" stop-color="#fff" stop-opacity="0.07" />
          <stop offset="1" stop-color="#fff" stop-opacity="0" />
        </radialGradient>
        <radialGradient :id="`${id}-highlight-glow`" gradientUnits="userSpaceOnUse" cx="98" cy="100.5" r="18">
          <stop offset="0.53" stop-color="#f5f8fd" stop-opacity="0" />
          <stop offset="0.611" stop-color="#f5f8fd" stop-opacity="0.43" />
          <stop offset="0.77" stop-color="#f5f8fd" stop-opacity="0.12" />
          <stop offset="1" stop-color="#f5f8fd" stop-opacity="0" />
        </radialGradient>
        <pattern :id="`${id}-scanline`" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#c9f8ff" opacity="0.055" />
        </pattern>
        <clipPath :id="`${id}-disc-clip`">
          <circle cx="80" cy="80" r="67" />
        </clipPath>
        <clipPath v-if="state !== 'normal'" :id="`${id}-lid`">
          <path
            class="z-fairy__lid"
            :d="state === 'thinking' ? 'M20 60 Q80 90 140 60 V160 H20 Z' : 'M20 60 Q80 30 140 60 V160 H20 Z'"
          />
          <rect x="0" y="108" width="160" height="52" />
        </clipPath>
        <template v-if="mode === 'tear'">
          <filter
            :id="`${id}-tear`"
            x="-30%"
            y="0%"
            width="160%"
            height="100%"
            color-interpolation-filters="sRGB"
          >
            <feTurbulence type="fractalNoise" :baseFrequency="noise.frequency" numOctaves="1" :seed="noise.seed" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 0 0 .5  0 0 0 1 0"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              :scale="noise.scale"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </template>
        <template v-if="mode === 'split'">
          <clipPath v-for="(slice, i) in slices" :id="`${id}-slice-${i}`" :key="i">
            <rect x="4" :y="slice.y" width="152" :height="slice.height" />
          </clipPath>
        </template>
      </defs>

      <circle v-if="!simple" cx="80" cy="80" r="79" :fill="`url(#${id}-disc-glow)`" />

      <g class="z-fairy__signal" :style="signalStyle">
        <g :id="`${id}-image`" :style="mode === 'tear' ? { filter: `url(#${id}-tear)` } : undefined">
          <circle cx="80" cy="80" r="68" :fill="`url(#${id}-disc)`" stroke="#f2fbff" stroke-width="1.2" />
          <g ref="lashesRef" class="z-fairy__lashes" :style="lashesStyle" :clip-path="`url(#${id}-disc-clip)`" fill="#2b3388">
            <circle cx="80" cy="80" r="51.75" />
            <rect x="37" y="37" width="86" height="86" rx="2" transform="rotate(3 80 80)" />
          </g>

          <g :clip-path="state === 'normal' ? undefined : `url(#${id}-lid)`">
            <g class="z-fairy__sclera">
              <circle cx="80" cy="80" r="48" fill="#eef0f5" />
              <circle v-if="!simple" cx="80" cy="80" r="56" :fill="`url(#${id}-sclera-glow)`" />
              <circle cx="80" cy="80" r="48" fill="none" stroke="#fff" stroke-width="0.8" stroke-opacity="0.16" />
            </g>
            <circle class="z-fairy__iris-outer" cx="80" cy="80" r="33" fill="#9daee0" />
            <circle class="z-fairy__iris" cx="80" cy="80" r="24.15" fill="#eef0f5" />
            <circle class="z-fairy__iris" cx="80" cy="80" r="23.5" fill="#317bcf" />
            <circle class="z-fairy__pupil" cx="80" cy="80" r="16.6" fill="none" stroke="#f5f8fd" stroke-width="0.1" />
            <circle class="z-fairy__pupil" cx="80" cy="80" r="16" fill="#3b3d8a" />
            <g class="z-fairy__iris">
              <circle v-if="!simple" cx="98" cy="100.5" r="18" :fill="`url(#${id}-highlight-glow)`" />
              <circle cx="98" cy="100.5" r="11" fill="#f5f8fd" />
            </g>
          </g>

          <circle ref="flashRef" cx="80" cy="80" r="68.6" fill="#fff" opacity="0" />
          <rect
            :clip-path="`url(#${id}-disc-clip)`"
            x="12"
            y="10"
            width="136"
            height="146"
            :fill="`url(#${id}-scanline)`"
            opacity="0.42"
          />
        </g>

        <template v-if="mode === 'split'">
          <use
            v-for="(slice, i) in slices"
            :key="i"
            :href="`#${id}-image`"
            :clip-path="`url(#${id}-slice-${i})`"
            :style="{ transform: `translateX(${slice.x}px)` }"
          />
        </template>
      </g>
    </svg>
  </span>
</template>

<script setup lang="ts">
/*! 改编自 Fairy-DSH（Copyright 2026 Chengzhibense，Apache-2.0），见 THIRD_PARTY_NOTICES.md */
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { CSSProperties, PropType } from 'vue'
import { oneOf, toCssLength, useZId } from '@src/utils'
import { fairyStates, type FairyState } from './constants'
import { haloLines } from './halo'

defineOptions({
  name: 'ZFairy'
})

const props = defineProps({
  state: {
    type: String as PropType<FairyState>,
    default: 'normal',
    validator: oneOf(fairyStates)
  },
  size: [Number, String],
  simple: Boolean,
  interactive: Boolean,
  label: String
})

const id = useZId('z-fairy')
const lashesRef = ref<SVGGElement>()
const flashRef = ref<SVGCircleElement>()

const between = (min: number, max: number) => min + Math.random() * (max - min)

type InterferenceMode = 'tear' | 'split'
const mode = ref<InterferenceMode | null>(null)
const signalStyle = ref<CSSProperties>()
const lashesStyle = ref<CSSProperties>()
const noise = reactive({ frequency: '', seed: 0, scale: 0 })
const slices = ref<{ y: number, height: number, x: number }[]>([])

const randomMode = (): InterferenceMode => (Math.random() > 0.4 ? 'tear' : 'split')

const cutSlices = () => {
  const weights = Array.from({ length: 5 }, () => between(0.9, 1.1))
  const unit = 136 / weights.reduce((sum, weight) => sum + weight, 0)
  let y = 12
  slices.value = weights.map((weight) => {
    const slice = { y, height: weight * unit, x: 0 }
    y += slice.height
    return slice
  })
}

const LASHES_DURATION = 15
let lashesAngle = 0
const freezeLashes = () => {
  const { a, b } = new DOMMatrix(getComputedStyle(lashesRef.value!).transform)
  lashesAngle = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360
  lashesStyle.value = { animation: 'none', transform: `rotate(${lashesAngle}deg)` }
}
const releaseLashes = () => {
  lashesStyle.value = { animationDelay: `${-lashesAngle / 360 * LASHES_DURATION}s` }
}

const setMode = (next: InterferenceMode | null) => {
  if (next === mode.value) return
  if (next === 'split') {
    cutSlices()
    freezeLashes()
  } else if (mode.value === 'split') {
    releaseLashes()
  }
  mode.value = next
}

const shake = (strong: boolean) => {
  const shift = strong ? 1.6 : 0.9
  const skew = strong ? 0.32 : 0.24
  const brightness = strong ? between(1.06, 1.18) : between(1.02, 1.14)
  const contrast = strong ? between(1.08, 1.22) : between(1.02, 1.16)
  signalStyle.value = {
    transform: `translateX(${between(-shift, shift)}px) skewX(${between(-skew, skew)}deg)`,
    filter: `brightness(${brightness}) contrast(${contrast})`
  }
  if (mode.value === 'tear') {
    noise.seed = Math.floor(between(1, 999))
    noise.frequency = `${between(0.004, 0.011)} ${strong ? between(0.78, 1.18) : between(0.65, 1)}`
    noise.scale = strong ? between(30, 46) : between(17, 29)
  } else {
    const offset = (strong ? between(4.2, 6.8) : between(1.4, 3)) * (Math.random() < 0.5 ? -1 : 1)
    slices.value.forEach((slice, i) => {
      slice.x = (i % 2 ? offset : -offset) + between(-0.35, 0.35)
    })
  }
}

let interferenceTimer: ReturnType<typeof setTimeout> | undefined
let switching = false

const calm = () => {
  clearTimeout(interferenceTimer)
  switching = false
  setMode(null)
  signalStyle.value = undefined
}

const interfere = (next: InterferenceMode, duration: number) => {
  if (!playable() || switching) return
  clearTimeout(interferenceTimer)
  setMode(next)
  shake(false)
  interferenceTimer = setTimeout(calm, duration)
}

const SWITCH_STEPS: [InterferenceMode, number][] = [
  ['tear', 40], ['tear', 28], ['split', 40], ['split', 40], ['tear', 40], ['tear', 40], ['tear', 40], ['tear', 28]
]
const playSwitch = (step = 0) => {
  const current = SWITCH_STEPS[step]
  if (!current) return calm()
  setMode(current[0])
  shake(true)
  interferenceTimer = setTimeout(playSwitch, current[1], step + 1)
}

watch(() => props.state, () => {
  if (!playable()) return
  clearTimeout(interferenceTimer)
  switching = true
  playSwitch()
})

let idleTimer: ReturnType<typeof setTimeout> | undefined
let flashTimer: ReturnType<typeof setTimeout> | undefined

const loopIdle = () => {
  idleTimer = setTimeout(() => {
    interfere(randomMode(), between(120, 200))
    loopIdle()
  }, between(3500, 7500))
}

const flash = () => {
  const easing = 'cubic-bezier(0.32, 0, 0.68, 1)'
  flashRef.value?.animate([
    { opacity: 0, easing },
    { opacity: between(0.026, 0.048), offset: 0.22, easing },
    { opacity: between(0.006, 0.016), offset: 0.48, easing },
    { opacity: between(0.018, 0.04), offset: 0.72, easing },
    { opacity: 0 }
  ], between(155, 255))
}
const loopFlash = () => {
  flashTimer = setTimeout(() => {
    if (props.state === 'normal' && !mode.value) flash()
    loopFlash()
  }, between(2000, 4500))
}

let motionQuery: MediaQueryList | undefined
const playable = () => !props.simple && !document.hidden && !motionQuery?.matches

const stop = () => {
  clearTimeout(idleTimer)
  clearTimeout(flashTimer)
  calm()
}
const restart = () => {
  stop()
  if (!playable()) return
  loopIdle()
  loopFlash()
}

watch(() => props.simple, restart, { flush: 'post' })
onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', restart)
  document.addEventListener('visibilitychange', restart)
  restart()
})
onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', restart)
  document.removeEventListener('visibilitychange', restart)
  stop()
})
</script>

<style>
@import './fairy.scss';
</style>
