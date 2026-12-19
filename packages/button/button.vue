<template>
  <button
    ref="buttonRef"
    :class="[
      'z-button',
      {
        'is-bold': zenless.isBold,
        'is-italic': zenless.isItalic,
        [`z-button--${size}`]: size,
        'z-button--default': !type,
        [`z-button--${type}`]: type,
        'z-button--highlight': highlight,
        'z-button--plain': plain && !hollow,
        'z-button--hollow': hollow,
        'z-button--round': round,
        'z-button--circle': circle,
        'z-button--coloured': isColoured,
        'z-button--has-icon': !!buttonIcon,
        'z-button--disabled': disabled || loading,
        'z-button--loading': loading,
        'z-button--active': isActive,
        'is-fading': isInactive
      }
    ]"
    :disabled="disabled || loading"
    :type="nativeType"
    :aria-busy="loading ? 'true' : undefined"
    @pointerdown="pressButtonHandle"
    @keydown="keyPressHandle"
    @keyup="keyReleaseHandle"
    @blur="releaseButton"
    @click="clickButtonHandler"
  >
    <div
      v-show="isActive"
      ref="buttonActiveRef"
      :class="['z-button--active__bg', { 'is-fadeout': isInactive }]"
      aria-hidden="true"
      @animationend="onFadeoutEnd"
    ></div>
    <i v-if="loading" class="z-button__icon is-loading z-icon-loading" aria-hidden="true"></i>
    <z-icon v-else-if="buttonIcon" class="z-button__icon" :name="buttonIcon.name" :color="buttonIcon.color" :style="iconReleaseStyle" aria-hidden="true"></z-icon>
    <div v-if="$slots.default" class="z-button__content"><slot></slot></div>
  </button>
</template>

<script setup lang="ts">
import ZIcon from '../icon/icon.vue'
import { ref, computed, watch, onBeforeUnmount, type PropType } from 'vue'
import { zenlessSizes, zenlessColors } from '../constants'
import { useZenless } from 'zui/index'
import { oneOf } from '@src/utils'
import type { ZenlessSize, ZenlessColor } from '@src/types'

const buttonRef = ref<HTMLButtonElement | null>(null)
const buttonActiveRef = ref<HTMLElement | null>(null)
const zenless = useZenless()

defineOptions({
  name: 'ZButton'
})

const props = defineProps({
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  type: {
    type: String as PropType<ZenlessColor>,
    validator: oneOf(zenlessColors)
  },
  icon: [String, Object] as PropType<string | Record<string, string>>,
  loading: Boolean,
  disabled: Boolean,
  plain: Boolean,
  round: {
    type: Boolean,
    default: true
  },
  circle: Boolean,
  hollow: Boolean,
  nativeType: {
    type: String as PropType<'button' | 'submit' | 'reset'>,
    default: 'button'
  },
  highlight: Boolean
})

const isActive = ref(false)
const isInactive = ref(false)
const buttonIcon = computed(() => {
  if (!props.icon) return undefined
  const icon: { name?: string; color?: string } = {}
  if (typeof props.icon === 'string') {
    Object.assign(icon, {
      name: props.icon
    })
  } else if (typeof props.icon === 'object') {
    Object.assign(icon, {
      name: Object.keys(props.icon)[0],
      color: Object.values(props.icon)[0]
    })
  }
  return icon
})
const isColoured = computed(() => !!props.type && props.type !== 'default' && !props.hollow)
const iconReleaseStyle = computed(() => {
  const color = buttonIcon.value?.color
  if (!color || (zenlessColors as readonly string[]).includes(color)) return undefined
  return { '--z-release-rest': color }
})

const emit = defineEmits<{ click: [evt: MouseEvent] }>()

const clickButtonHandler = (e: MouseEvent) => {
  emit('click', e)
}

const FADEOUT_FALLBACK_MS = 200
let fadeoutTimer: ReturnType<typeof setTimeout> | undefined

const isInert = () => props.disabled || props.loading

const pressButtonHandle = (e: PointerEvent) => {
  if (e.button > 0) return
  if (isInert()) return
  if (isActive.value) return
  isActive.value = true
  isInactive.value = false
  document.addEventListener('pointerup', releaseButton)
  document.addEventListener('pointercancel', releaseButton)
}
const keyPressHandle = (e: KeyboardEvent) => {
  if (e.repeat) return
  if (e.key !== ' ' && e.key !== 'Enter') return
  if (isInert()) return
  if (isActive.value) return
  isActive.value = true
  isInactive.value = false
}
const keyReleaseHandle = (e: KeyboardEvent) => {
  if (e.key !== ' ' && e.key !== 'Enter') return
  releaseButton()
}
const detachRelease = () => {
  document.removeEventListener('pointerup', releaseButton)
  document.removeEventListener('pointercancel', releaseButton)
}
const finishFadeout = () => {
  clearTimeout(fadeoutTimer)
  fadeoutTimer = undefined
  isInactive.value = false
  isActive.value = false
}
const releaseButton = () => {
  detachRelease()
  if (!isActive.value || isInactive.value) return
  isInactive.value = true
  fadeoutTimer = setTimeout(finishFadeout, FADEOUT_FALLBACK_MS)
}
const onFadeoutEnd = (e: AnimationEvent) => {
  if (!isInactive.value) return
  if (!e.animationName.startsWith('z_light_release')) return
  finishFadeout()
}

watch(() => props.disabled || props.loading, (inert) => {
  if (inert && isActive.value) releaseButton()
})

onBeforeUnmount(() => {
  detachRelease()
  clearTimeout(fadeoutTimer)
})
</script>

<style scoped>
@import './button.scss';
</style>