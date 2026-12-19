<template>
  <div :class="[
    'z-scrollbar__bar',
    {
      'z-scrollbar__horizontal': horizontal,
      'z-scrollbar__vertical': !horizontal,
      'is-cornered': cornered,
      'is-dragging': dragging
    }
  ]" aria-hidden="true">
    <i class="z-scrollbar__arrow z-scrollbar__arrow--start"></i>
    <div ref="laneRef" class="z-scrollbar__thumb" @pointerdown="clickThumbHandler">
      <div ref="trackRef" class="z-scrollbar__track" :style="{
        transform: `translate${barCtx.axis}(${move}%)`,
        [barCtx.size]: size
      }" @pointerdown="clickTrackHandler"></div>
    </div>
    <i class="z-scrollbar__arrow z-scrollbar__arrow--end"></i>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, inject, onBeforeUnmount } from 'vue'
import { scrollbarContextKey, barContext } from './constants'

defineOptions({
  name: 'ZScrollbarBar'
})

const props = defineProps({
  horizontal: Boolean,
  move: Number,
  size: String
})

const laneRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
let grabOffset = 0
let cursorDown = false

const scrollbar = inject(scrollbarContextKey)!
const barCtx = computed(() => {
  return barContext[props.horizontal ? 'horizontal' : 'vertical']
})
const cornered = computed(() => (
  props.horizontal ? scrollbar.fixedAxis.value.y : scrollbar.fixedAxis.value.x
))

const dragging = ref(false)

const laneBox = () => {
  const rect = laneRef.value?.getBoundingClientRect()
  if (!rect) return { start: 0, length: 0 }
  const { direction, size } = barCtx.value
  return { start: rect[direction], length: rect[size] }
}
const scrollTo = (trackStart: number) => {
  const { scroll, scrollSize } = barCtx.value
  const lane = laneBox()
  if (!lane.length) return
  const wrap = scrollbar.wrapRef.value
  if (!wrap) return
  wrap[scroll] = (trackStart - lane.start) / lane.length * wrap[scrollSize]
}
const clickThumbHandler = (e: MouseEvent) => {
  if (e.button > 0) return
  const { client, size } = barCtx.value
  const trackLength = trackRef.value?.getBoundingClientRect()[size] ?? 0
  scrollTo(e[client] - trackLength / 2)
}
const clickTrackHandler = (e: PointerEvent) => {
  if (e.ctrlKey || e.button > 0) return
  e.stopPropagation()
  e.preventDefault()
  const { client, direction } = barCtx.value
  const target = e.currentTarget as HTMLElement
  grabOffset = e[client] - target.getBoundingClientRect()[direction]
  cursorDown = true
  dragging.value = true
  target.setPointerCapture?.(e.pointerId)
  target.addEventListener('pointermove', pointerMoveHandler)
  target.addEventListener('pointerup', pointerUpHandler)
  target.addEventListener('pointercancel', pointerUpHandler)
  document.documentElement.style.userSelect = 'none'
}
const pointerMoveHandler = (e: PointerEvent) => {
  if (!cursorDown) return
  scrollTo(e[barCtx.value.client] - grabOffset)
}
const pointerUpHandler = (e?: PointerEvent) => {
  cursorDown = false
  dragging.value = false
  grabOffset = 0
  const target = (e?.currentTarget as HTMLElement | null | undefined) || trackRef.value
  target?.removeEventListener('pointermove', pointerMoveHandler)
  target?.removeEventListener('pointerup', pointerUpHandler)
  target?.removeEventListener('pointercancel', pointerUpHandler)
  document.documentElement.style.userSelect = ''
}
onBeforeUnmount(() => {
  if (cursorDown) pointerUpHandler()
})
</script>

<style scoped>
@import './scrollbar.scss';
</style>