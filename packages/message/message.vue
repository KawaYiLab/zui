<template>
  <div
    :class="['z-message', {
      [`z-message--${type}`]: type,
      'z-message--bottom': placement === 'bottom',
      'has-icon': !!iconType
    }]"
    :role="type === 'error' ? 'alert' : 'status'"
    :aria-live="type === 'error' ? 'assertive' : 'polite'"
    aria-atomic="true"
  >
    <span v-if="iconType" :class="['z-message__icon', `z-message__icon--${iconType}`]" aria-hidden="true"></span>
    <div ref="contentRef" :class="['z-message__content', { 'is-loop': loop }]" :style="loopStyle">
      <slot v-if="$slots.default"></slot>
      <span v-else class="z-message__track"><span ref="textRef" class="z-message__text">{{ message }}</span><span
        class="z-message__text is-clone" aria-hidden="true">{{ message }}</span></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots, onMounted, onBeforeUnmount, type PropType } from 'vue'
import { messageTypes, messageIcons, type MessageType, type MessageIcon } from './constants'

defineOptions({
  name: 'ZMessage'
})

const props = defineProps({
  message: [String, Object] as PropType<string | object>,
  type: {
    type: String as PropType<MessageType>,
    validator: (v: string) => (messageTypes as readonly string[]).includes(v)
  },
  placement: {
    type: String as PropType<'top' | 'bottom'>,
    default: 'top'
  },
  icon: {
    type: [Boolean, String] as PropType<boolean | MessageIcon>,
    default: undefined,
    validator: (v: boolean | string) => typeof v === 'boolean' || (messageIcons as readonly string[]).includes(v)
  }
})
const emit = defineEmits<{ loop: [ms: number] }>()
const slots = useSlots()
const iconType = computed<string | null>(() => {
  const icon = props.icon === undefined ? !slots.default : props.icon
  if (!icon) return null
  if (typeof icon === 'string') return icon
  return props.type || 'info'
})

const LOOP_SPEED = 100 * 0.739
const LOOP_GAP = 40 * 0.739
const LOOP_DELAY = 1
const contentRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)
const loop = ref(false)
const loopDistance = ref(0)
const loopStyle = computed(() => loop.value
  ? {
      '--z-message-loop-gap': `${LOOP_GAP}px`,
      '--z-message-loop-distance': `${loopDistance.value}px`,
      '--z-message-loop-duration': `${(loopDistance.value / LOOP_SPEED).toFixed(3)}s`,
      '--z-message-loop-delay': `${LOOP_DELAY}s`
    }
  : null)
let ro: ResizeObserver | null = null
let frame = 0
let motionQuery: MediaQueryList | null = null
const measure = () => {
  frame = 0
  const box = contentRef.value
  const text = textRef.value
  if (!box || !text || !box.isConnected) return
  const cs = getComputedStyle(box)
  const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
  const width = text.getBoundingClientRect().width
  const reduce = motionQuery ? motionQuery.matches : false
  const overflow = avail > 0 && width > avail + 0.5
  loop.value = overflow && !reduce
  if (loop.value) {
    loopDistance.value = +(width + LOOP_GAP).toFixed(2)
    emit('loop', Math.ceil((LOOP_DELAY + loopDistance.value / LOOP_SPEED) * 1000))
  }
}
const schedule = () => {
  if (frame || typeof requestAnimationFrame === 'undefined') return
  frame = requestAnimationFrame(measure)
}
onMounted(() => {
  if (slots.default || typeof window === 'undefined') return
  motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
  motionQuery?.addEventListener?.('change', schedule)
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(schedule)
    if (contentRef.value) ro.observe(contentRef.value)
  }
  document.fonts?.ready?.then(schedule)
  schedule()
})
onBeforeUnmount(() => {
  ro?.disconnect()
  motionQuery?.removeEventListener?.('change', schedule)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<style scoped>
@import './message.scss';
</style>
