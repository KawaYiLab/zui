<template>
  <div
    :class="['z-dropdown-item', {
      'is-disabled': disabled,
      'is-active': active,
      'is-bold': zenless.isBold,
      'is-italic': zenless.isItalic
    }]"
    :id="itemId"
    :role="role"
    :aria-checked="isListbox || active === undefined ? undefined : active"
    :aria-selected="isListbox ? !!active : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    tabindex="-1"
    @click.stop="handleClick(false)"
    @keydown.enter.prevent.stop="handleClick(true)"
    @keydown.space.prevent.stop="handleClick(true)"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, type PropType } from 'vue'
import { useZenless } from 'zui/index'
import { dropdownContextKey, type DropdownCommand } from './constants'
import { generateId, useZId } from '@src/utils'

defineOptions({
  name: 'ZDropdownItem'
})

const zenless = useZenless()
const props = defineProps({
  command: [String, Number, Boolean] as PropType<DropdownCommand>,
  disabled: Boolean,
  active: {
    type: Boolean,
    default: undefined
  }
})
const command = computed<DropdownCommand>(() => props.command ?? generateId())
const itemId = useZId('z-dropdown-item')
const dropdown = inject(dropdownContextKey)!
const isListbox = computed(() => dropdown.popupRole?.value === 'listbox')
const role = computed(() => {
  if (isListbox.value) return 'option'
  return props.active === undefined ? 'menuitem' : 'menuitemradio'
})

const handleClick = (viaKeyboard?: boolean) => {
  if (props.disabled) return
  dropdown.handleItemClick(command.value, viaKeyboard)
}
</script>

<style scoped>
@import './dropdown-item.scss';
</style>