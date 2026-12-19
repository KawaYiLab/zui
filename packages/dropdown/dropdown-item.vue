<template>
  <div
    :class="['z-dropdown-item', {
      'is-disabled': disabled,
      'is-active': active,
      'is-bold': zenless.isBold,
      'is-italic': zenless.isItalic
    }]"
    :role="role"
    :aria-checked="isListbox || active === undefined ? undefined : String(active)"
    :aria-selected="isListbox ? String(!!active) : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    tabindex="-1"
    @click.stop="handleClick(false)"
    @keydown.enter.prevent.stop="handleClick(true)"
    @keydown.space.prevent.stop="handleClick(true)"
  >
    <slot></slot>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { dropdownContextKey } from './constants'
import { generateId } from '@src/utils'

defineOptions({
  name: 'ZDropdownItem'
})

const zenless = useZenless()
const props = defineProps({
  command: [String, Number, Boolean],
  disabled: Boolean,
  active: {
    type: Boolean,
    default: undefined
  }
})
const command = computed(() => props.command ?? generateId())
const dropdown = inject(dropdownContextKey)
const isListbox = computed(() => dropdown.popupRole?.value === 'listbox')
const role = computed(() => {
  if (isListbox.value) return 'option'
  return props.active === undefined ? 'menuitem' : 'menuitemradio'
})

const handleClick = (viaKeyboard) => {
  if (props.disabled) return
  dropdown.handleItemClick(command.value, viaKeyboard)
}
</script>

<style scoped>
@import './dropdown-item.scss';
</style>