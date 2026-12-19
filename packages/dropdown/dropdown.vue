<template>
  <div
    ref="rootRef"
    :class="['z-dropdown', {
      [`z-dropdown--${size}`]: size,
      'is-visible': visible,
      'is-disabled': disabled,
      'is-bold': zenless.isBold,
      [`z-dropdown--direction-${currentDirection}`]: currentDirection,
      'z-dropdown--align-start': align === 'start'
    }]"
    @mousedown.stop
    @pointerdown="resetKeyboardIntent"
    @mouseenter="onHoverHandler"
    @mouseleave="onLeaveHandler"
    @click="onClickHandler"
    @keydown="onKeydown"
  >
    <slot></slot>
    <div
      v-if="contentVisible"
      :id="contentId"
      ref="contentRef"
      class="z-dropdown__content"
      :role="popupRole"
      @click.stop
    >
      <div v-if="maxHeight != null" class="z-dropdown__scroll" :style="{ maxHeight: maxHeightValue }">
        <slot name="dropdown"></slot>
      </div>
      <slot v-else name="dropdown"></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, provide, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { zenlessSizes } from 'zenless-ui/constants'
import { dropdownTriggers, dropdownContextKey } from './constants'
import { registerDropdown, closeAllDropdownsExcept, getClippingAncestor } from './manager'
import { generateId } from '@src/utils'

defineOptions({
  name: 'ZDropdown'
})

const zenless = useZenless()
const props = defineProps({
  trigger: {
    type: String,
    default: 'hover',
    validator: (v) => dropdownTriggers.includes(v)
  },
  disabled: Boolean,
  size: {
    type: String,
    validator: (v) => zenlessSizes.includes(v)
  },
  hideOnCommand: {
    type: Boolean,
    default: true
  },
  direction: {
    type: String,
    default: 'auto',
    validator: (v) => ['auto', 'up', 'down'].includes(v)
  },
  align: {
    type: String,
    default: 'end',
    validator: (v) => ['start', 'end'].includes(v)
  },
  maxHeight: {
    type: [Number, String],
    default: undefined
  },
  eager: Boolean,
  popupRole: {
    type: String,
    default: 'menu',
    validator: (v) => ['menu', 'listbox'].includes(v)
  }
})
const maxHeightValue = computed(() =>
  typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
)
const contentId = `z-dropdown-${generateId()}`
const visible = ref(false)
const contentVisible = ref(props.eager)
const currentDirection = ref('down')
const rootRef = ref(null)
const contentRef = ref(null)
const emits = defineEmits(['command', 'trigger'])

const readPx = (style, name, fallback) => {
  const value = parseFloat(style.getPropertyValue(name))
  return Number.isFinite(value) ? value : fallback
}
const getMenuHeight = () => {
  const content = contentRef.value
  if (!content) return 0
  const renderedHeight = content.offsetHeight || content.clientHeight
  if (renderedHeight) return renderedHeight
  const style = window.getComputedStyle(content)
  const itemHeight = readPx(style, '--z-dd-item-h', 40)
  const gap = readPx(style, '--z-dd-gap', 4)
  const pad = readPx(style, '--z-dd-pad', 4)
  const count = content.querySelectorAll('.z-dropdown-item').length || 1
  return itemHeight * count + gap * (count - 1) + pad * 2
}

const getOffset = () => {
  const root = rootRef.value
  const value = root ? parseFloat(window.getComputedStyle(root).getPropertyValue('--z-dd-offset')) : NaN
  return Number.isFinite(value) ? value : 8
}

const onHideMenu = () => {
  if (props.disabled) return
  if (!visible.value) return
  visible.value = false
  emits('trigger', visible.value)
  document.removeEventListener('mousedown', onHideMenu)
}

let keyboardIntent = false
const resetKeyboardIntent = () => {
  keyboardIntent = false
}

const getTrigger = () => {
  const root = rootRef.value
  if (!root) return null
  return Array.from(root.children).find((el) => el !== contentRef.value) || null
}

const focusTrigger = () => {
  const trigger = getTrigger()
  if (!trigger) return
  const focusable = trigger.matches('button, [href], input, [tabindex]')
    ? trigger
    : trigger.querySelector('button, [href], input, [tabindex]')
  focusable?.focus()
}

const getItems = () => {
  const content = contentRef.value
  if (!content) return []
  return Array.from(content.querySelectorAll('.z-dropdown-item:not(.is-disabled)'))
}

const focusItem = (which) => {
  const items = getItems()
  if (!items.length) return
  const current = items.indexOf(document.activeElement)
  let index
  if (which === 'first') index = 0
  else if (which === 'last') index = items.length - 1
  else if (which === 'next') index = current < 0 ? 0 : (current + 1) % items.length
  else if (which === 'prev') index = current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length
  else {
    const active = items.findIndex((el) => el.classList.contains('is-active') || el.classList.contains('selected'))
    index = active >= 0 ? active : 0
  }
  items[index].focus({ preventScroll: false })
}

const openByKeyboard = async (which) => {
  await open()
  if (props.trigger === 'click') document.addEventListener('mousedown', onHideMenu)
  await nextTick()
  focusItem(which)
}

const onKeydown = (event) => {
  if (props.disabled) return
  const inContent = contentRef.value?.contains(event.target)
  if (!visible.value) {
    if (inContent) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openByKeyboard(event.key === 'ArrowDown' ? 'initial' : 'last')
    } else if (event.key === 'Enter' || event.key === ' ') {
      const native = event.target.closest?.('button') ||
        (event.key === 'Enter' && event.target.closest?.('a[href]'))
      const t = event.target
      const editable = t.isContentEditable || (t.matches?.('input, textarea') && !t.readOnly)
      if (native && rootRef.value?.contains(native)) {
        keyboardIntent = true
      } else if (!event.defaultPrevented && !editable) {
        event.preventDefault()
        openByKeyboard('initial')
      }
    }
    return
  }
  switch (event.key) {
    case 'Escape':
      event.preventDefault()
      event.stopPropagation()
      onHideMenu()
      focusTrigger()
      break
    case 'ArrowDown':
      event.preventDefault()
      focusItem(inContent ? 'next' : 'initial')
      break
    case 'ArrowUp':
      event.preventDefault()
      focusItem(inContent ? 'prev' : 'last')
      break
    case 'Home':
      if (!inContent) return
      event.preventDefault()
      focusItem('first')
      break
    case 'End':
      if (!inContent) return
      event.preventDefault()
      focusItem('last')
      break
    case 'Tab':
      onHideMenu()
      break
  }
}

const resolveDirection = () => {
  if (props.direction !== 'auto') {
    currentDirection.value = props.direction
    return
  }
  const root = rootRef.value
  if (!root) return
  const rect = root.getBoundingClientRect()
  const clip = getClippingAncestor(root)?.getBoundingClientRect()
  const top = Math.max(clip ? clip.top : 0, 0)
  const bottom = Math.min(clip ? clip.bottom : window.innerHeight, window.innerHeight)
  const k = root.offsetHeight ? rect.height / root.offsetHeight : 1
  const need = (getMenuHeight() + getOffset()) * (Number.isFinite(k) && k > 0 ? k : 1)
  const below = bottom - rect.bottom
  const above = rect.top - top
  currentDirection.value = (below >= need || below >= above) ? 'down' : 'up'
}

const open = async () => {
  contentVisible.value = true
  await nextTick()
  const prevDirection = currentDirection.value
  resolveDirection()
  const newDirection = currentDirection.value
  const root = rootRef.value
  const content = contentRef.value
  if (root && content && prevDirection !== newDirection) {
    content.style.transition = 'none'
    root.classList.remove(`z-dropdown--direction-${prevDirection}`)
    root.classList.add(`z-dropdown--direction-${newDirection}`)
    content.offsetHeight
    content.style.transition = ''
  }
  if (content) content.offsetHeight
  closeAllDropdownsExcept(onHideMenu)
  visible.value = true
  emits('trigger', visible.value)
}

const HOVER_CLOSE_DELAY = 140
let leaveTimer = null
const clearLeaveTimer = () => {
  if (leaveTimer === null) return
  clearTimeout(leaveTimer)
  leaveTimer = null
}
const onHoverHandler = async () => {
  if (props.disabled) return
  if (props.trigger !== 'hover') return
  clearLeaveTimer()
  if (visible.value) return
  await open()
}
const onLeaveHandler = () => {
  if (props.disabled) return
  if (props.trigger !== 'hover') return
  clearLeaveTimer()
  leaveTimer = setTimeout(() => {
    leaveTimer = null
    onHideMenu()
  }, HOVER_CLOSE_DELAY)
}
const onClickHandler = async () => {
  if (props.disabled) return
  if (props.trigger !== 'click') return
  if (visible.value) {
    onHideMenu()
    return
  }
  await open()
  document.addEventListener('mousedown', onHideMenu)
  if (keyboardIntent) {
    keyboardIntent = false
    await nextTick()
    focusItem('initial')
  }
}
const handleItemClick = (command, viaKeyboard = false) => {
  if (props.disabled) return
  if (props.hideOnCommand) {
    onHideMenu()
    if (viaKeyboard) focusTrigger()
  }
  emits('command', command)
}

const syncTriggerAria = () => {
  let trigger = getTrigger()
  if (!trigger) return
  if (props.popupRole === 'listbox') {
    trigger = trigger.matches('input, button, [tabindex]') ? trigger : (trigger.querySelector('input, button, [tabindex]') || trigger)
    trigger.setAttribute('role', 'combobox')
  }
  trigger.setAttribute('aria-haspopup', props.popupRole)
  trigger.setAttribute('aria-expanded', String(visible.value))
  if (contentVisible.value) trigger.setAttribute('aria-controls', contentId)
}
watch([visible, contentVisible], syncTriggerAria)

let unregisterDropdown = null
onMounted(() => {
  unregisterDropdown = registerDropdown(onHideMenu)
  syncTriggerAria()
})
onBeforeUnmount(() => {
  if (unregisterDropdown) unregisterDropdown()
  clearLeaveTimer()
  document.removeEventListener('mousedown', onHideMenu)
})

provide(dropdownContextKey, {
  handleItemClick,
  popupRole: computed(() => props.popupRole)
})
</script>

<style scoped>
@import './dropdown.scss';
</style>