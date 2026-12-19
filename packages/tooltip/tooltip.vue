<template>
  <div
    ref="rootRef"
    :class="['z-tooltip', {
      [`at-${currentPlacement}`]: currentPlacement,
      'is-visible': shown,
      'is-disabled': disabled
    }]"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown.esc="keyboardOpen = false"
  >
    <slot></slot>
    <div ref="layerRef" class="z-tooltip__layer" popover="manual">
      <div class="z-tooltip__arrow" aria-hidden="true"></div>
      <div :id="tooltipId" ref="popperRef" :class="['z-tooltip__popper', { 'is-bold': zenless.isBold }]" role="tooltip">
        <slot v-if="$slots.content" name="content"></slot>
        <span v-else>{{ content }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUpdated, onBeforeUnmount, type PropType } from 'vue'
import { useZenless } from 'zui/index'
import { useZId, oneOf } from '@src/utils'
import { showPopover, hidePopover, trackAnchor } from '@src/utils/popover'
import { tooltipPlacements, type TooltipPlacement } from './constants'

defineOptions({
  name: 'ZTooltip'
})

const zenless = useZenless()
const props = defineProps({
  content: String,
  placement: {
    type: String as PropType<TooltipPlacement>,
    validator: oneOf(tooltipPlacements)
  },
  visible: Boolean,
  disabled: Boolean
})

const rootRef = ref<HTMLElement | null>(null)
const layerRef = ref<HTMLElement | null>(null)
const popperRef = ref<HTMLElement | null>(null)
const tooltipId = useZId('z-tooltip')

const currentPlacement = ref<string | undefined>(props.placement)

const HOVER_DELAY = 150
const hovered = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined
const canHover = () => typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
const onPointerEnter = (event: PointerEvent) => {
  if (props.disabled || event.pointerType !== 'mouse' || !canHover()) return
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => {
    hoverTimer = undefined
    hovered.value = true
  }, HOVER_DELAY)
}
const onPointerLeave = () => {
  clearTimeout(hoverTimer)
  hoverTimer = undefined
  hovered.value = false
}

const keyboardOpen = ref(false)
const onFocusIn = (event: FocusEvent) => {
  if (props.disabled) return
  keyboardOpen.value = (event.target as HTMLElement | null)?.matches?.(':focus-visible') ?? false
}
const onFocusOut = () => {
  keyboardOpen.value = false
}

const wantOpen = computed(() => props.visible || (!props.disabled && (hovered.value || keyboardOpen.value)))
const shown = ref(false)

type Side = 'top' | 'bottom' | 'left' | 'right'
const opposite: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const overflowOf = (side: Side) => {
  const rect = popperRef.value?.getBoundingClientRect()
  if (!rect) return 0
  const vw = document.documentElement.clientWidth
  const vh = document.documentElement.clientHeight
  if (side === 'top') return Math.max(0, -rect.top)
  if (side === 'bottom') return Math.max(0, rect.bottom - vh)
  if (side === 'left') return Math.max(0, -rect.left)
  return Math.max(0, rect.right - vw)
}
const fitPlacement = async () => {
  const base = props.placement || 'top'
  const [side, align] = base.split('-') as [Side, string | undefined]
  currentPlacement.value = props.placement
  await nextTick()
  const over = overflowOf(side)
  if (!over) return
  const flipped = opposite[side] + (align ? `-${align}` : '')
  currentPlacement.value = flipped
  await nextTick()
  if (overflowOf(opposite[side]) >= over) currentPlacement.value = props.placement
}

const CLOSE_MS = 200
let closeTimer: ReturnType<typeof setTimeout> | undefined
let stopTracking: (() => void) | null = null
const open = async () => {
  clearTimeout(closeTimer)
  closeTimer = undefined
  const layer = layerRef.value
  if (!layer) return
  showPopover(layer)
  if (!stopTracking) stopTracking = trackAnchor(rootRef.value, layer)
  if (!shown.value) await fitPlacement()
  if (!wantOpen.value) return
  void layer.offsetHeight
  shown.value = true
}
const close = () => {
  shown.value = false
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    closeTimer = undefined
    if (shown.value) return
    hidePopover(layerRef.value)
    stopTracking?.()
    stopTracking = null
  }, CLOSE_MS)
}
watch(wantOpen, (value) => (value ? open() : close()))

const linkTrigger = () => {
  const trigger = rootRef.value?.firstElementChild
  if (trigger && !trigger.classList.contains('z-tooltip__layer')) {
    trigger.setAttribute('aria-describedby', tooltipId)
  }
}
onMounted(() => {
  linkTrigger()
  if (wantOpen.value) open()
})
onUpdated(linkTrigger)
onBeforeUnmount(() => {
  clearTimeout(hoverTimer)
  clearTimeout(closeTimer)
  stopTracking?.()
  hidePopover(layerRef.value)
})
</script>

<style scoped>
@import './tooltip.scss';
</style>
