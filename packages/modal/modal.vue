<template>
  <Teleport :to="teleportTarget" :disabled="!teleport || inline">
    <Transition name="z-modal" :duration="transitionDuration" @after-leave="onAfterLeave">
      <component
        :is="inline ? 'div' : 'dialog'"
        v-show="modelValue"
        ref="modalRef"
        v-bind="$attrs"
        :class="['z-modal', {
        'is-drawer': isDrawer,
        'is-visible': modelValue && !inline,
        'is-inline': inline,
        'is-mask': mask && !inline,
        'is-fullscreen': fullscreen,
        'is-dialog': isDialog,
        'has-well': hasWell,
        'has-footer': showFooter,
        'is-bold': zenless.isBold
      }]"
        @mousedown.self="onMaskDown"
        @click.self="handleMask"
        :closedby="inline ? undefined : 'none'"
        @cancel="onCancel"
        @close="onNativeClose"
        :aria-labelledby="!inline && (title || $slots.title) ? titleId : undefined"
      >
        <div
          ref="wrapRef"
          class="z-modal__wrap"
          :role="inline ? 'region' : undefined"
          :aria-labelledby="inline && (title || $slots.title) ? titleId : undefined"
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
      </component>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, computed, nextTick, onMounted, onBeforeUnmount, onUnmounted, onActivated, onDeactivated, type PropType } from 'vue'
import { useZId, oneOf } from '@src/utils'
import { translate } from '@src/utils/locale'
import { lockScroll, unlockScroll } from './scroll-lock'
import { raiseMessages, pushModal, removeModal, rehomeMessages, isModalOpen } from '@src/utils/popover'
import { useZenless } from 'zui/index'
import { zhCn } from 'zui/locale/index'

defineOptions({
  name: 'ZModal',
  inheritAttrs: false
})

const zenless = useZenless()
const props = defineProps({
  title: String,
  mode: {
    type: String as PropType<'modal' | 'drawer' | 'model'>,
    default: 'modal',
    validator: oneOf(['modal', 'drawer', 'model'])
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
const modelValue = defineModel<boolean>({
  type: Boolean,
  default: false
})
const modalRef = ref<HTMLDialogElement | null>(null)
const isDrawer = computed(() => props.mode === 'drawer')
const isDialog = computed(() => !isDrawer.value && !props.fullscreen)
const hasWell = computed(() => isDialog.value && props.well)
const defaultCancelText = computed(() => zenless?.locale?.data?.modal?.cancel || zhCn.data.modal?.cancel)
const teleportTarget = computed(() => (typeof props.teleport === 'string' && props.teleport ? props.teleport : 'body'))
const transitionDuration = computed(() => {
  if (isDrawer.value) return { enter: 333, leave: 190 }
  if (props.fullscreen) return { enter: 283, leave: 190 }
  return { enter: 200, leave: 190 }
})
const defaultConfirmText = computed(() => zenless?.locale?.data?.modal?.confirm || zhCn.data.modal?.confirm)

const emits = defineEmits<{
  open: []
  close: []
  closed: []
  cancel: []
  confirm: []
}>()

const titleId = useZId('z-modal-title')
const wrapRef = ref<HTMLElement | null>(null)

let restoreFocusEl: HTMLElement | null = null
let locked = false
let deactivated = false

const onOpen = async () => {
  emits('open')
  if (deactivated) return
  if (!locked) {
    lockScroll()
    locked = true
  }
  const active = document.activeElement as HTMLElement | null
  if (!(restoreFocusEl && modalRef.value?.contains(active))) restoreFocusEl = active
  await nextTick()
  bindArrows()
  if (!wrapRef.value?.isConnected) {
    focusOnMount = true
    return
  }
  enterTopLayer()
}
const showDialog = () => {
  const el = modalRef.value
  if (!el || props.inline || typeof el.showModal !== 'function' || isModalOpen(el)) return
  if (el.open) {
    closingByScript = true
    el.close()
  }
  try {
    el.showModal()
  } catch {
    return
  }
  pushModal(el)
  raiseMessages()
}
let closingByScript = false
const closeDialog = () => {
  const el = modalRef.value
  if (el) removeModal(el)
  if (!el?.open || typeof el.close !== 'function') return
  closingByScript = true
  el.close()
}
let focusOnMount = false
const focusIn = () => {
  const wrap = wrapRef.value
  if (!wrap || !wrap.isConnected) return
  const auto = wrap.querySelector<HTMLElement>('[autofocus]')
  ;(auto || wrap).focus({ preventScroll: true })
}
const enterTopLayer = () => {
  const keep = !!wrapRef.value?.contains(document.activeElement)
  showDialog()
  if (!keep) focusIn()
}
onMounted(() => {
  if (!focusOnMount) return
  focusOnMount = false
  if (modelValue.value) enterTopLayer()
})
const release = () => {
  if (locked) {
    unlockScroll()
    locked = false
  }
}
const onAfterLeave = () => {
  closeDialog()
  release()
  const el = restoreFocusEl
  restoreFocusEl = null
  const open = Array.from(document.querySelectorAll<HTMLElement>('.z-modal.is-visible > .z-modal__wrap'))
    .filter((wrap) => wrap !== wrapRef.value)
  const top = open[open.length - 1]
  if (top && !(el && open.some((wrap) => wrap.contains(el)))) {
    if (!top.contains(document.activeElement)) top.focus({ preventScroll: true })
  } else if (el && typeof el.focus === 'function' && el.isConnected) {
    el.focus({ preventScroll: true })
  }
  emits('closed')
}
let leaveFallbackTimer: ReturnType<typeof setTimeout> | undefined
watch(modelValue, (value) => {
  if (value && !props.inline) onOpen()
  else if (!value && modalRef.value) {
    removeModal(modalRef.value)
    rehomeMessages(modalRef.value)
    clearTimeout(leaveFallbackTimer)
    leaveFallbackTimer = setTimeout(() => {
      if (!modelValue.value) closeDialog()
    }, transitionDuration.value.leave + 300)
  }
}, { immediate: true })
onBeforeUnmount(() => {
  clearTimeout(leaveFallbackTimer)
  clearTimeout(deactivateTimer)
  if (modalRef.value) {
    removeModal(modalRef.value)
    rehomeMessages(modalRef.value)
  }
  closeDialog()
  release()
})

let deactivateTimer: ReturnType<typeof setTimeout> | undefined
const DEACTIVATE_WAIT_MS = 2000
const finishDeactivate = () => {
  clearTimeout(deactivateTimer)
  deactivateTimer = undefined
  const el = modalRef.value
  if (el) {
    removeModal(el)
    rehomeMessages(el)
  }
  closeDialog()
  release()
}
onDeactivated(() => {
  if (props.inline) return
  deactivated = true
  clearTimeout(leaveFallbackTimer)
  const startedAt = Date.now()
  const waitDetached = () => {
    if (!deactivated) return
    if (modalRef.value?.isConnected && Date.now() - startedAt < DEACTIVATE_WAIT_MS) {
      deactivateTimer = setTimeout(waitDetached, 50)
      return
    }
    finishDeactivate()
  }
  waitDetached()
})
onActivated(() => {
  if (!deactivated) return
  deactivated = false
  clearTimeout(deactivateTimer)
  deactivateTimer = undefined
  if (props.inline || !modelValue.value) return
  if (!locked) {
    lockScroll()
    locked = true
  }
  nextTick(() => {
    bindArrows()
    if (modelValue.value) enterTopLayer()
  })
})
let unmountedOpen = false
onBeforeUnmount(() => {
  unmountedOpen = !!modelValue.value && !!wrapRef.value?.contains(document.activeElement)
})
onUnmounted(() => {
  const el = restoreFocusEl
  restoreFocusEl = null
  if (!unmountedOpen) return
  const active = document.activeElement
  if (active && active !== document.body) return
  if (el && typeof el.focus === 'function' && el.isConnected) el.focus({ preventScroll: true })
})

const onCancel = (event: Event) => {
  event.preventDefault()
}
const onNativeClose = () => {
  if (closingByScript) {
    closingByScript = false
    return
  }
  if (modelValue.value && !props.inline) close()
}

const isTopAtCenter = () => {
  const root = modalRef.value
  if (!root || typeof document.elementFromPoint !== 'function') return false
  const hit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2)
  return !!hit && root.contains(hit)
}
const onDocKeydown = (event: KeyboardEvent) => {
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

const bodyRef = ref<{ scrollTarget: HTMLElement | null } | null>(null)
const canScrollUp = ref(false)
const canScrollDown = ref(false)
let arrowEl: HTMLElement | null = null
let arrowObserver: ResizeObserver | null = null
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

const onKeydown = (event: KeyboardEvent) => {
  if (props.inline) return
  if (event.key !== 'Escape') return
  if (!props.closable && !props.maskClosable) return
  event.stopPropagation()
  close()
}

let maskPressed = false
const onMaskDown = (event: PointerEvent | MouseEvent) => {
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
let closeReleaseTimer: ReturnType<typeof setTimeout> | undefined
const detachCloseRelease = () => {
  document.removeEventListener('pointerup', releaseClose)
  document.removeEventListener('pointercancel', releaseClose)
}
const finishCloseRelease = () => {
  clearTimeout(closeReleaseTimer)
  closeReleaseTimer = undefined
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
const onClosePress = (event: PointerEvent) => {
  if (event.button > 0 || closePressed.value) return
  finishCloseRelease()
  closePressed.value = true
  document.addEventListener('pointerup', releaseClose)
  document.addEventListener('pointercancel', releaseClose)
}
const onCloseKeydown = (event: KeyboardEvent) => {
  if (event.repeat || (event.key !== ' ' && event.key !== 'Enter') || closePressed.value) return
  finishCloseRelease()
  closePressed.value = true
}
const onCloseKeyup = (event: KeyboardEvent) => {
  if (event.key === ' ' || event.key === 'Enter') releaseClose()
}
const onCloseReleaseEnd = (event: AnimationEvent) => {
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