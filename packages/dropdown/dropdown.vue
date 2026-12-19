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
      popover="manual"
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

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onBeforeUnmount, nextTick, type PropType } from 'vue'
import { useZenless } from 'zui/index'
import { zenlessSizes } from 'zui/constants'
import {
  dropdownTriggers, dropdownContextKey,
  type DropdownTrigger, type DropdownDirection, type DropdownAlign, type DropdownPopupRole, type DropdownCommand
} from './constants'
import type { ZenlessSize } from '@src/types'
import { registerDropdown, closeAllDropdownsExcept, getClippingAncestor } from './manager'
import { useZId, oneOf } from '@src/utils'
import { showPopover, hidePopover, trackAnchor, supportsPopover } from '@src/utils/popover'

defineOptions({
  name: 'ZDropdown'
})

const zenless = useZenless()
const props = defineProps({
  trigger: {
    type: String as PropType<DropdownTrigger>,
    default: 'hover',
    validator: oneOf(dropdownTriggers)
  },
  disabled: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  hideOnCommand: {
    type: Boolean,
    default: true
  },
  direction: {
    type: String as PropType<DropdownDirection>,
    default: 'auto',
    validator: oneOf<DropdownDirection>(['auto', 'up', 'down'])
  },
  align: {
    type: String as PropType<DropdownAlign>,
    default: 'end',
    validator: oneOf<DropdownAlign>(['start', 'end'])
  },
  maxHeight: {
    type: [Number, String],
    default: undefined
  },
  eager: Boolean,
  popupRole: {
    type: String as PropType<DropdownPopupRole>,
    default: 'menu',
    validator: oneOf<DropdownPopupRole>(['menu', 'listbox'])
  },
  virtualFocus: Boolean
})
const maxHeightValue = computed(() =>
  typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
)
const contentId = useZId('z-dropdown')
const visible = ref(false)
const contentVisible = ref(props.eager)
const currentDirection = ref<'up' | 'down'>('down')
const rootRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const emits = defineEmits<{
  command: [command: any]
  trigger: [visible: boolean]
}>()

const readPx = (style: CSSStyleDeclaration, name: string, fallback: number) => {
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

const CLOSE_MS = 200
let hideTimer: ReturnType<typeof setTimeout> | null = null
let stopTracking: (() => void) | null = null
const clearHideTimer = () => {
  if (hideTimer === null) return
  clearTimeout(hideTimer)
  hideTimer = null
}
const leaveTopLayer = () => {
  hideTimer = null
  if (visible.value) return
  hidePopover(contentRef.value)
  stopTracking?.()
  stopTracking = null
}

const onHideMenu = () => {
  if (props.disabled) return
  if (!visible.value) return
  visible.value = false
  emits('trigger', visible.value)
  document.removeEventListener('mousedown', onHideMenu)
  setHighlighted(null)
  resetTypeahead()
  clearHideTimer()
  hideTimer = setTimeout(leaveTopLayer, CLOSE_MS)
}

let keyboardIntent = false
const resetKeyboardIntent = () => {
  keyboardIntent = false
}

const getTrigger = (): HTMLElement | null => {
  const root = rootRef.value
  if (!root) return null
  return (Array.from(root.children) as HTMLElement[]).find((el) => el !== contentRef.value) || null
}

const getFocusTarget = (): HTMLElement | null => {
  const trigger = getTrigger()
  if (!trigger) return null
  return trigger.matches('button, [href], input, [tabindex]')
    ? trigger
    : trigger.querySelector<HTMLElement>('button, [href], input, [tabindex]')
}
const focusTrigger = () => {
  getFocusTarget()?.focus()
}

const getItems = (): HTMLElement[] => {
  const content = contentRef.value
  if (!content) return []
  return Array.from(content.querySelectorAll<HTMLElement>('.z-dropdown-item:not(.is-disabled)'))
    .filter((el) => el.style.display !== 'none')
}

let highlightedEl: HTMLElement | null = null
const setHighlighted = (el: HTMLElement | null | undefined) => {
  if (highlightedEl === el) return
  highlightedEl?.classList.remove('is-highlighted')
  highlightedEl = el || null
  const target = getFocusTarget()
  if (highlightedEl) {
    highlightedEl.classList.add('is-highlighted')
    highlightedEl.scrollIntoView?.({ block: 'nearest' })
    target?.setAttribute('aria-activedescendant', highlightedEl.id)
  } else {
    target?.removeAttribute('aria-activedescendant')
  }
}
const moveTo = (el: HTMLElement | null | undefined) => {
  if (props.virtualFocus) setHighlighted(el)
  else el?.focus({ preventScroll: false })
}

type FocusTarget = 'first' | 'last' | 'next' | 'prev' | 'initial'
const focusItem = (which: FocusTarget) => {
  const items = getItems()
  if (!items.length) {
    if (props.virtualFocus) setHighlighted(null)
    return
  }
  const active0 = props.virtualFocus ? highlightedEl : document.activeElement
  const current = active0 ? items.indexOf(active0 as HTMLElement) : -1
  let index: number
  if (which === 'first') index = 0
  else if (which === 'last') index = items.length - 1
  else if (which === 'next') index = current < 0 ? 0 : (current + 1) % items.length
  else if (which === 'prev') index = current < 0 ? items.length - 1 : (current - 1 + items.length) % items.length
  else {
    const active = items.findIndex((el) => el.classList.contains('is-active') || el.classList.contains('selected'))
    index = active >= 0 ? active : 0
  }
  moveTo(items[index])
}

const TYPEAHEAD_RESET_MS = 700
let typeahead = ''
let typeaheadTimer: ReturnType<typeof setTimeout> | undefined
const resetTypeahead = () => {
  clearTimeout(typeaheadTimer)
  typeaheadTimer = undefined
  typeahead = ''
}
const isTypeaheadKey = (event: KeyboardEvent) => (
  event.key.length === 1 && event.key !== ' ' &&
  !event.ctrlKey && !event.metaKey && !event.altKey && !event.isComposing
)
const itemText = (el: HTMLElement) => (el.textContent ?? '').replace(/\s+/g, ' ').trim().toLowerCase()
const findByTypeahead = (char: string) => {
  clearTimeout(typeaheadTimer)
  typeaheadTimer = setTimeout(resetTypeahead, TYPEAHEAD_RESET_MS)
  typeahead += char.toLowerCase()
  const items = getItems()
  if (!items.length) return null
  const current = items.indexOf(document.activeElement as HTMLElement)
  const repeated = [...typeahead].every((c) => c === typeahead[0])
  const search = repeated ? typeahead.charAt(0) : typeahead
  const start = current < 0 ? 0 : (repeated ? current + 1 : current)
  const ordered = [...items.slice(start), ...items.slice(0, start)]
  return ordered.find((el) => itemText(el).startsWith(search)) || null
}
const typeaheadTo = (char: string) => {
  const match = findByTypeahead(char)
  if (match) moveTo(match)
}

const openByKeyboard = async (which: FocusTarget) => {
  await open()
  if (props.trigger === 'click') document.addEventListener('mousedown', onHideMenu)
  await nextTick()
  focusItem(which)
}

const isEditable = (t: HTMLElement) =>
  t.isContentEditable || (t.matches?.('input, textarea') && !(t as HTMLInputElement).readOnly)

const onKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return
  const target = event.target as HTMLElement
  const inContent = contentRef.value?.contains(target)
  const editable = isEditable(target)
  if (!visible.value) {
    if (inContent) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openByKeyboard(event.key === 'ArrowDown' ? 'initial' : 'last')
    } else if (event.key === 'Enter' || event.key === ' ') {
      const native = target.closest?.('button') ||
        (event.key === 'Enter' && target.closest?.('a[href]'))
      if (native && rootRef.value?.contains(native)) {
        keyboardIntent = true
      } else if (!event.defaultPrevented && !editable) {
        event.preventDefault()
        openByKeyboard('initial')
      }
    } else if (props.popupRole === 'listbox' && !editable && !event.defaultPrevented && isTypeaheadKey(event)) {
      event.preventDefault()
      const char = event.key
      openByKeyboard('initial').then(() => typeaheadTo(char))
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
      focusItem(inContent || (props.virtualFocus && highlightedEl) ? 'next' : 'initial')
      break
    case 'ArrowUp':
      event.preventDefault()
      focusItem(inContent || (props.virtualFocus && highlightedEl) ? 'prev' : 'last')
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
    case 'Enter':
      if (!props.virtualFocus || inContent || event.isComposing) return
      event.preventDefault()
      highlightedEl?.click()
      break
    case 'Tab':
      onHideMenu()
      break
    default:
      if (props.virtualFocus || !isTypeaheadKey(event)) return
      if (!inContent && (props.popupRole !== 'listbox' || editable)) return
      event.preventDefault()
      typeaheadTo(event.key)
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
  const clip = supportsPopover ? null : getClippingAncestor(root)?.getBoundingClientRect()
  const top = Math.max(clip ? clip.top : 0, 0)
  const bottom = Math.min(clip ? clip.bottom : window.innerHeight, window.innerHeight)
  const k = root.offsetHeight ? rect.height / root.offsetHeight : 1
  const need = (getMenuHeight() + getOffset()) * (Number.isFinite(k) && k > 0 ? k : 1)
  const below = bottom - rect.bottom
  const above = rect.top - top
  currentDirection.value = (below >= need || below >= above) ? 'down' : 'up'
}

const open = async () => {
  clearHideTimer()
  contentVisible.value = true
  await nextTick()
  const content0 = contentRef.value
  showPopover(content0)
  if (!stopTracking && content0) stopTracking = trackAnchor(rootRef.value, content0)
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
let leaveTimer: ReturnType<typeof setTimeout> | null = null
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
const handleItemClick = (command: DropdownCommand, viaKeyboard = false) => {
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

let unregisterDropdown: (() => void) | null = null
onMounted(() => {
  unregisterDropdown = registerDropdown(onHideMenu)
  syncTriggerAria()
})
onBeforeUnmount(() => {
  if (unregisterDropdown) unregisterDropdown()
  clearLeaveTimer()
  clearHideTimer()
  resetTypeahead()
  stopTracking?.()
  stopTracking = null
  hidePopover(contentRef.value)
  document.removeEventListener('mousedown', onHideMenu)
})

const show = async () => {
  if (props.disabled || visible.value) return
  await open()
  if (props.trigger === 'click') document.addEventListener('mousedown', onHideMenu)
}
defineExpose({ open: show, close: onHideMenu, highlight: focusItem })

provide(dropdownContextKey, {
  handleItemClick,
  popupRole: computed(() => props.popupRole)
})
</script>

<style scoped>
@import './dropdown.scss';
</style>