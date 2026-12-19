<template>
  <Teleport :to="teleportTarget" :disabled="!teleport || inline">
    <Transition name="z-modal" :duration="transitionDuration" @after-leave="onAfterLeave">
      <div v-show="modelValue" ref="modalRef" v-bind="$attrs" :class="['z-modal', {
        'is-drawer': isDrawer,
        'is-visible': modelValue && !inline,
        'is-inline': inline,
        'is-mask': mask && !inline,
        'is-fullscreen': fullscreen,
        'is-dialog': isDialog,
        'has-well': hasWell,
        'has-footer': showFooter,
        'is-bold': zenless.isBold
      }]" @mousedown.self="onMaskDown" @click.self="handleMask">
        <div
          ref="wrapRef"
          class="z-modal__wrap"
          :role="inline ? 'region' : 'dialog'"
          :aria-modal="modelValue && !inline ? 'true' : undefined"
          :aria-labelledby="title || $slots.title ? titleId : undefined"
          :tabindex="inline ? undefined : -1"
          :style="{
            width: `${width}${typeof width === 'number' ? 'px' : ''}`
          }"
          @keydown="onKeydown"
        >
          <div v-if="isDialog" class="z-modal__decor" aria-hidden="true">
            <div class="z-modal__marquee">
              <span
                v-for="row in MARQUEE_ROWS"
                :key="row.n"
                :class="['z-modal__marquee-row', `is-${row.dir}`]"
                :style="{ '--n': `${row.n}px`, '--t': `${row.t}px` }"
              >{{ ' ' }}<span class="z-modal__marquee-text">{{ MARQUEE_TEXT }}</span></span>
            </div>
          </div>
          <div v-if="fullscreen && !isDrawer" class="z-modal__band" aria-hidden="true">
            <div class="z-modal__band-strips">
              <span v-for="strip in BAND_STRIPS" :key="strip" :class="['z-modal__band-strip', `is-${strip}`]">
                <span class="z-modal__band-glyphs"></span>
              </span>
            </div>
          </div>
          <div v-if="!fullscreen || title" class="z-modal__header">
            <div v-if="title || $slots.title" :id="titleId" class="z-modal__title">
              <slot v-if="$slots.title" name="title"></slot>
              <span v-else>{{ title }}</span>
              <span v-if="titleEn" class="z-modal__title-en">{{ titleEn }}</span>
            </div>
            <button
              v-if="(isDrawer || !fullscreen) && closable"
              type="button"
              :class="['z-modal__close', { 'is-pressed': closePressed, 'is-release': closeRelease }]"
              :aria-label="translate(zenless, 'a11y.close')"
              @pointerdown="onClosePress"
              @keydown="onCloseKeydown"
              @keyup="onCloseKeyup"
              @blur="releaseClose"
              @click="handleClose"
            >
              <span class="z-modal__close-halo" aria-hidden="true"></span>
              <span class="z-modal__close-leaf" aria-hidden="true"></span>
              <span class="z-modal__close-ring" aria-hidden="true"></span>
              <span class="z-modal__close-ring-line" aria-hidden="true"></span>
              <span class="z-modal__close-face" aria-hidden="true"></span>
              <span class="z-modal__close-face-line" aria-hidden="true"></span>
              <span class="z-modal__close-light" aria-hidden="true" @animationend="onCloseReleaseEnd"></span>
              <span class="z-modal__close-icon" aria-hidden="true"></span>
            </button>
          </div>
          <div class="z-modal__well">
            <z-scrollbar v-if="scroll" ref="bodyRef" :fixed="false" :hide-scroll="hasWell" class="z-modal__body">
              <div class="z-modal__content">
                <slot></slot>
              </div>
            </z-scrollbar>
            <div v-else class="z-modal__body is-static">
              <div class="z-modal__content">
                <slot></slot>
              </div>
            </div>
            <template v-if="hasWell">
              <span v-show="canScrollUp" class="z-modal__arrow is-up" aria-hidden="true"></span>
              <span v-show="canScrollDown" class="z-modal__arrow is-down" aria-hidden="true"></span>
            </template>
          </div>
          <div v-if="showFooter" class="z-modal__footer">
            <slot v-if="$slots.footer" name="footer"></slot>
            <template v-else>
              <z-button v-if="showCancel" @click="handleCancel" :icon="{ error: '#ff4444' }" class="z-modal__cancel">{{ cancelText || defaultCancelText }}</z-button>
              <z-button @click="handleConfirm" :icon="{ success: '#00cc0d' }" class="z-modal__confirm">{{ confirmText || defaultConfirmText }}</z-button>
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, computed, nextTick, onMounted, onBeforeUnmount, onUnmounted } from 'vue'
import { generateId } from '@src/utils'
import { translate } from '@src/utils/locale'
import { lockScroll, unlockScroll } from './scroll-lock'
import { useZenless } from 'zenless-ui/index'
import { zhCn } from 'zenless-ui/locale/index'

defineOptions({
  name: 'ZModal',
  inheritAttrs: false
})

const zenless = useZenless()
const props = defineProps({
  title: String,
  mode: {
    type: String,
    default: 'modal',
    validator: (v) => ['modal', 'drawer', 'model'].includes(v)
  },
  titleEn: String,
  inline: Boolean,
  teleport: {
    type: [String, Boolean],
    default: false
  },
  width: [String, Number],
  mask: {
    type: Boolean,
    default: true
  },
  maskClosable: {
    type: Boolean,
    default: true
  },
  closable: {
    type: Boolean,
    default: true
  },
  fullscreen: Boolean,
  well: {
    type: Boolean,
    default: true
  },
  showFooter: {
    type: Boolean,
    default: true
  },
  escapeFallback: {
    type: Boolean,
    default: true
  },
  scroll: {
    type: Boolean,
    default: true
  },
  showCancel: {
    type: Boolean,
    default: true
  },
  cancelText: String,
  confirmText: String
})
const modelValue = defineModel({
  type: Boolean
})
const modalRef = ref(null)
const isDrawer = computed(() => props.mode === 'drawer')
const isDialog = computed(() => !isDrawer.value && !props.fullscreen)
const hasWell = computed(() => isDialog.value && props.well)
const defaultCancelText = computed(() => zenless?.locale?.data?.modal?.cancel || zhCn.data.modal.cancel)
const teleportTarget = computed(() => (typeof props.teleport === 'string' && props.teleport ? props.teleport : 'body'))
const transitionDuration = computed(() => {
  if (isDrawer.value) return { enter: 333, leave: 190 }
  if (props.fullscreen) return { enter: 283, leave: 190 }
  return { enter: 200, leave: 190 }
})
const defaultConfirmText = computed(() => zenless?.locale?.data?.modal?.confirm || zhCn.data.modal.confirm)

const emits = defineEmits(['open', 'close', 'closed', 'cancel', 'confirm'])

const titleId = `z-modal-title-${generateId()}`
const wrapRef = ref(null)

let restoreFocusEl = null
let locked = false
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
const getFocusable = () => Array.from(wrapRef.value?.querySelectorAll(FOCUSABLE) || [])
  .filter((el) => el.offsetParent !== null || el.getClientRects().length > 0)

const onOpen = async () => {
  emits('open')
  if (!locked) {
    lockScroll()
    locked = true
  }
  const active = document.activeElement
  if (!(restoreFocusEl && modalRef.value?.contains(active))) restoreFocusEl = active
  await nextTick()
  bindArrows()
  raise()
  if (!wrapRef.value?.isConnected) {
    focusOnMount = true
    return
  }
  focusIn()
}
let focusOnMount = false
const focusIn = () => {
  const wrap = wrapRef.value
  if (!wrap || !wrap.isConnected || wrap.contains(document.activeElement)) return
  const auto = wrap.querySelector('[autofocus]')
  ;(auto || wrap).focus({ preventScroll: true })
}
onMounted(() => {
  if (!focusOnMount) return
  focusOnMount = false
  if (modelValue.value) {
    raise()
    focusIn()
  }
})
const raise = () => {
  const el = modalRef.value
  if (!el) return
  let top = -1
  document.querySelectorAll('.z-modal.is-visible').forEach((other) => {
    if (other !== el) top = Math.max(top, Number(other.dataset.zLayer || 0))
  })
  const layer = top + 1
  el.dataset.zLayer = String(layer)
  el.style.zIndex = layer > 0 ? `calc(var(--z-modal-z-index, 999) + ${layer})` : ''
}
const release = () => {
  if (locked) {
    unlockScroll()
    locked = false
  }
}
const onAfterLeave = () => {
  release()
  const el = restoreFocusEl
  restoreFocusEl = null
  const open = Array.from(document.querySelectorAll('.z-modal.is-visible > .z-modal__wrap'))
    .filter((wrap) => wrap !== wrapRef.value)
  const top = open[open.length - 1]
  if (top && !(el && open.some((wrap) => wrap.contains(el)))) {
    if (!top.contains(document.activeElement)) top.focus({ preventScroll: true })
  } else if (el && typeof el.focus === 'function' && el.isConnected) {
    el.focus({ preventScroll: true })
  }
  emits('closed')
}
watch(modelValue, (value) => {
  if (value && !props.inline) onOpen()
}, { immediate: true })
onBeforeUnmount(release)
let unmountedOpen = false
onBeforeUnmount(() => {
  unmountedOpen = modelValue.value && !!wrapRef.value?.contains(document.activeElement)
})
onUnmounted(() => {
  const el = restoreFocusEl
  restoreFocusEl = null
  if (!unmountedOpen) return
  const active = document.activeElement
  if (active && active !== document.body) return
  if (el && typeof el.focus === 'function' && el.isConnected) el.focus({ preventScroll: true })
})

const isTopAtCenter = () => {
  const root = modalRef.value
  if (!root || typeof document.elementFromPoint !== 'function') return false
  const hit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2)
  return !!hit && root.contains(hit)
}
const onDocKeydown = (event) => {
  if (event.key !== 'Escape' || event.defaultPrevented || event.repeat || !modelValue.value) return
  if (!props.escapeFallback || (!props.closable && !props.maskClosable)) return
  const active = document.activeElement
  if (active && active !== document.body && active !== document.documentElement) return
  if (!isTopAtCenter()) return
  event.preventDefault()
  close()
}
watch(modelValue, (value) => {
  if (typeof document === 'undefined') return
  if (value && !props.inline) document.addEventListener('keydown', onDocKeydown)
  else document.removeEventListener('keydown', onDocKeydown)
}, { immediate: true })
onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.removeEventListener('keydown', onDocKeydown)
})

const BAND_STRIPS = ['big-top', 'small', 'big-bottom']

const MARQUEE_TEXT = 'ZENLESS ZONE ZERO '.repeat(4)
const MARQUEE_ROWS = [
  { n: 418.34, t: 250.82, dir: 'right' },
  { n: 167.70, t: 69.99, dir: 'left' },
  { n: -82.01, t: 116.75, dir: 'right' },
  { n: -332.65, t: -64.08, dir: 'left' },
  { n: 668.30, t: 160.64, dir: 'left' },
  { n: -582.36, t: -17.32, dir: 'right' }
]

const bodyRef = ref(null)
const canScrollUp = ref(false)
const canScrollDown = ref(false)
let arrowEl = null
let arrowObserver = null
const updateArrows = () => {
  const el = arrowEl
  if (!el) return
  canScrollUp.value = el.scrollTop > 1
  canScrollDown.value = el.scrollTop + el.clientHeight < el.scrollHeight - 1
}
const unbindArrows = () => {
  if (arrowEl) arrowEl.removeEventListener('scroll', updateArrows)
  arrowObserver?.disconnect()
  arrowObserver = null
  arrowEl = null
  canScrollUp.value = false
  canScrollDown.value = false
}
const bindArrows = () => {
  const el = hasWell.value ? bodyRef.value?.scrollTarget : null
  if (el === arrowEl) {
    updateArrows()
    return
  }
  unbindArrows()
  if (!el) return
  arrowEl = el
  el.addEventListener('scroll', updateArrows, { passive: true })
  if (typeof ResizeObserver !== 'undefined') {
    arrowObserver = new ResizeObserver(updateArrows)
    arrowObserver.observe(el)
    if (el.firstElementChild) arrowObserver.observe(el.firstElementChild)
  }
  updateArrows()
}
onMounted(bindArrows)
watch(hasWell, () => nextTick(bindArrows))
onBeforeUnmount(unbindArrows)

const close = () => {
  modelValue.value = false
  emits('close')
}

const onKeydown = (event) => {
  if (props.inline) return
  if (event.key === 'Escape') {
    if (!props.closable && !props.maskClosable) return
    event.stopPropagation()
    close()
    return
  }
  if (event.key !== 'Tab') return
  const items = getFocusable()
  if (!items.length) {
    event.preventDefault()
    wrapRef.value?.focus()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && (document.activeElement === first || document.activeElement === wrapRef.value)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

let maskPressed = false
const onMaskDown = (event) => {
  if (props.inline) return
  maskPressed = true
  event.preventDefault()
  const wrap = wrapRef.value
  if (wrap && !wrap.contains(document.activeElement)) wrap.focus({ preventScroll: true })
}
const handleMask = () => {
  const pressed = maskPressed
  maskPressed = false
  if (!pressed) return
  if (!props.maskClosable) return
  close()
}
const handleClose = () => {
  close()
}

const CLOSE_RELEASE_FALLBACK_MS = 200
const closePressed = ref(false)
const closeRelease = ref(false)
let closeReleaseTimer = null
const detachCloseRelease = () => {
  document.removeEventListener('pointerup', releaseClose)
  document.removeEventListener('pointercancel', releaseClose)
}
const finishCloseRelease = () => {
  clearTimeout(closeReleaseTimer)
  closeReleaseTimer = null
  closeRelease.value = false
}
const releaseClose = () => {
  detachCloseRelease()
  if (!closePressed.value) return
  closePressed.value = false
  closeRelease.value = true
  clearTimeout(closeReleaseTimer)
  closeReleaseTimer = setTimeout(finishCloseRelease, CLOSE_RELEASE_FALLBACK_MS)
}
const onClosePress = (event) => {
  if (event.button > 0 || closePressed.value) return
  finishCloseRelease()
  closePressed.value = true
  document.addEventListener('pointerup', releaseClose)
  document.addEventListener('pointercancel', releaseClose)
}
const onCloseKeydown = (event) => {
  if (event.repeat || (event.key !== ' ' && event.key !== 'Enter') || closePressed.value) return
  finishCloseRelease()
  closePressed.value = true
}
const onCloseKeyup = (event) => {
  if (event.key === ' ' || event.key === 'Enter') releaseClose()
}
const onCloseReleaseEnd = (event) => {
  if (closeRelease.value && event.animationName.startsWith('z_light_release')) finishCloseRelease()
}
onBeforeUnmount(() => {
  detachCloseRelease()
  clearTimeout(closeReleaseTimer)
})
const handleCancel = () => {
  emits('cancel')
}
const handleConfirm = () => {
  emits('confirm')
}
</script>

<style scoped>
@import './modal.scss';
</style>