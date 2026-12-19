<template>
  <div :class="['z-slider', {
    'is-disabled': disabled,
    'is-pressed': pressed,
    'is-dragging': dragging
  }]">
    <span v-if="showValue" class="z-slider__value" aria-hidden="true">{{ tooltipText }}</span>
    <div
      ref="slider"
      class="z-slider__rail"
      @pointerdown="onRailDown"
    >
      <div class="z-slider__track" :style="{
        '--z-slider-ratio': ratio
      }"></div>
      <component
        :is="tooltip ? Tooltip : 'div'"
        :class="['z-slider__handle', {
          'dragging': dragging
        }]"
        :content="tooltip ? tooltipText : undefined"
        :visible="tooltip ? (dragging || keyboardActive) : undefined"
        :disabled="tooltip ? disabled : undefined"
        :style="{
          left: currentPosition
        }"
        role="slider"
        :tabindex="disabled ? -1 : 0"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="modelValue"
        :aria-valuetext="tooltipText"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-label="ariaLabel"
        @keydown="onKeydown"
        @focus="onFocus"
        @blur="keyboardActive = false"
      ></component>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount, type PropType } from 'vue'
import Tooltip from '../tooltip'

defineOptions({
  name: 'ZSlider'
})

const props = defineProps({
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  disabled: Boolean,
  step: {
    type: Number,
    default: 1
  },
  tooltip: {
    type: [Boolean, Function] as PropType<boolean | ((value: number) => string | number)>
  },
  showValue: Boolean,
  ariaLabel: String
})

const slider = ref<HTMLElement | null>(null)
const dragging = ref(false)
const pressed = ref(false)
const keyboardActive = ref(false)
const modelValue = defineModel({
  type: Number,
  default: 0
})
const ratio = computed(() => {
  const span = props.max - props.min
  const value = span ? (modelValue.value - props.min) / span : 0
  return Math.min(1, Math.max(0, value || 0))
})
const currentPosition = computed(() => `${ratio.value * 100}%`)
const tooltipText = computed(() => (
  typeof props.tooltip === 'function' ? `${props.tooltip(modelValue.value)}` : `${modelValue.value}`
))
const steps = computed(() => (props.max - props.min) / props.step)
const precision = computed(() => Math.max(...[props.max, props.min, props.step].map((item) => {
  const [, decimal] = `${item}`.split('.')
  return decimal ? decimal.length : 0
})))
const emit = defineEmits<{
  change: [value: number]
  input: [value: number]
}>()

const clampValue = (value: number) => {
  const stepped = props.min + Math.round((value - props.min) / props.step) * props.step
  const clamped = Math.min(props.max, Math.max(props.min, stepped))
  return +clamped.toFixed(precision.value)
}
const setValue = (value: number) => {
  const next = clampValue(value)
  if (next === modelValue.value) return false
  modelValue.value = next
  emit('input', next)
  return true
}
const setPosition = (clientX: number) => {
  if (!slider.value) return
  const rect = slider.value.getBoundingClientRect()
  let percent = (clientX - rect.left) / rect.width * 100
  if (percent < 0) percent = 0
  else if (percent > 100) percent = 100
  setValue(props.min + Math.round(steps.value * percent / 100) * props.step)
}

let captureTarget: HTMLElement | null = null
let startValue: number | null = null
const onRailDown = (e: PointerEvent) => {
  if (props.disabled) return
  if (e.button > 0) return
  e.preventDefault()
  startValue = modelValue.value
  pressed.value = true
  setPosition(e.clientX)
  const target = e.currentTarget as HTMLElement
  captureTarget = target
  target.setPointerCapture?.(e.pointerId)
  target.addEventListener('pointermove', onDragging)
  target.addEventListener('pointerup', onDragEnd)
  target.addEventListener('pointercancel', onDragEnd)
  slider.value?.querySelector<HTMLElement>('.z-slider__handle')?.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
}
const onDragging = (e: PointerEvent) => {
  dragging.value = true
  setPosition(e.clientX)
}
const detach = () => {
  if (!captureTarget) return
  captureTarget.removeEventListener('pointermove', onDragging)
  captureTarget.removeEventListener('pointerup', onDragEnd)
  captureTarget.removeEventListener('pointercancel', onDragEnd)
  captureTarget = null
}
const onDragEnd = () => {
  detach()
  pressed.value = false
  dragging.value = false
  if (startValue !== modelValue.value) emit('change', modelValue.value)
  startValue = null
}

const onFocus = (e: FocusEvent) => {
  keyboardActive.value = (e.target as HTMLElement | null)?.matches?.(':focus-visible') ?? false
}
const onKeydown = (e: KeyboardEvent) => {
  if (props.disabled) return
  const big = Math.max(props.step, (props.max - props.min) / 10)
  const map: Record<string, number> = {
    ArrowLeft: -props.step,
    ArrowDown: -props.step,
    ArrowRight: props.step,
    ArrowUp: props.step,
    PageDown: -big,
    PageUp: big
  }
  let next: number
  const delta = map[e.key]
  if (delta !== undefined) next = modelValue.value + delta
  else if (e.key === 'Home') next = props.min
  else if (e.key === 'End') next = props.max
  else return
  e.preventDefault()
  keyboardActive.value = true
  if (setValue(next)) emit('change', modelValue.value)
}

onBeforeUnmount(detach)
</script>

<style scoped>
@import './slider.scss';
</style>
