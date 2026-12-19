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

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { zenlessSizes, zenlessColors } from '../constants'
import { useZenless } from 'zenless-ui/index'

const buttonRef = ref(null)
const buttonActiveRef = ref(null)
const zenless = useZenless()

defineOptions({
  name: 'ZButton'
})

const props = defineProps({
  size: {
    type: String,
    validator: (v) => zenlessSizes.includes(v)
  },
  type: {
    type: String,
    validator: (v) => zenlessColors.includes(v)
  },
  icon: [String, Object],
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
    type: String,
    default: 'button'
  },
  highlight: Boolean
})

const isActive = ref(false)
const isInactive = ref(false)
const buttonIcon = computed(() => {
  if (!props.icon) return undefined
  const icon = {}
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
  if (!color || zenlessColors.includes(color)) return undefined
  return { '--z-release-rest': color }
})

const emit = defineEmits(['click'])

const clickButtonHandler = (e) => {
  emit('click', e)
}

const FADEOUT_FALLBACK_MS = 200
let fadeoutTimer = null

const isInert = () => props.disabled || props.loading

const pressButtonHandle = (e) => {
  if (e.button > 0) return
  if (isInert()) return
  if (isActive.value) return
  isActive.value = true
  isInactive.value = false
  document.addEventListener('pointerup', releaseButton)
  document.addEventListener('pointercancel', releaseButton)
}
const keyPressHandle = (e) => {
  if (e.repeat) return
  if (e.key !== ' ' && e.key !== 'Enter') return
  if (isInert()) return
  if (isActive.value) return
  isActive.value = true
  isInactive.value = false
}
const keyReleaseHandle = (e) => {
  if (e.key !== ' ' && e.key !== 'Enter') return
  releaseButton()
}
const detachRelease = () => {
  document.removeEventListener('pointerup', releaseButton)
  document.removeEventListener('pointercancel', releaseButton)
}
const finishFadeout = () => {
  clearTimeout(fadeoutTimer)
  fadeoutTimer = null
  isInactive.value = false
  isActive.value = false
}
const releaseButton = () => {
  detachRelease()
  if (!isActive.value || isInactive.value) return
  isInactive.value = true
  fadeoutTimer = setTimeout(finishFadeout, FADEOUT_FALLBACK_MS)
}
const onFadeoutEnd = (e) => {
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