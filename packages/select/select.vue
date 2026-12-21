<template>
  <div
    :class="['z-select', `z-select--${size || 'default'}`, {
      'is-focused': focused,
      'is-focus-visible': focusVisible && !disabled,
      'is-disabled': disabled,
      'is-searching': searching,
      'is-italic': zenless.isItalic
    }]"
    @pointerdown="pointerFocus = true"
    @focusin="handleFocusin"
    @focusout="handleFocusout"
  >
    <z-dropdown
      ref="dropdownRef"
      class="z-select__wrap"
      trigger="click"
      :size="size"
      :disabled="disabled"
      eager
      popup-role="listbox"
      :virtual-focus="filterable"
      @trigger="handleTrigger"
      @command="handleCommand"
    >
      <z-input
        :class="['z-select__input', { 'is-readonly': searching }]"
        :readonly="!searching"
        :size="size"
        :model-value="searching ? query : displayValue"
        :disabled="disabled"
        :clearable="clearable && !searching"
        :placeholder="searching && hasValue ? String(displayValue) : placeholder"
        :autocomplete="filterable ? 'off' : undefined"
        @input="handleQuery"
        @keydown="handleInputKeydown"
        @click="handleInputClick"
        @clear="handleClear"
      >
        <template #suffix>
          <i class="z-select__arrow" aria-hidden="true"></i>
        </template>
      </z-input>
      <template #dropdown>
        <z-scrollbar hide-scroll :resizable="false" class="z-select__options">
          <div v-if="isEmpty" class="z-select__empty">
            <slot v-if="$slots.empty" name="empty"></slot>
            <span v-else>{{ emptyText || defaultEmptyText }}</span>
          </div>
          <div v-else-if="noMatch" class="z-select__empty" role="status">
            {{ noMatchText || defaultNoMatchText }}
          </div>
          <slot></slot>
        </z-scrollbar>
      </template>
    </z-dropdown>
    <input v-if="name" type="hidden" :name="name" :value="hiddenValue" :disabled="disabled">
  </div>
</template>

<script setup lang="ts">
import ZDropdown from '../dropdown/dropdown.vue'
import ZInput from '../input/input.vue'
import ZScrollbar from '../scrollbar/scrollbar.vue'
import { ref, provide, computed, nextTick, type PropType } from 'vue'
import { zenlessSizes } from '../constants'
import { selectContextKey, type SelectValue } from './constants'
import type { ZenlessSize } from '@src/types'
import { useZenless } from 'zui/index'
import { zhCn } from 'zui/locale/index'
import { isValidValue, oneOf } from '@src/utils'

defineOptions({
  name: 'ZSelect'
})

const zenless = useZenless()
const props = defineProps({
  name: String,
  disabled: Boolean,
  placeholder: String,
  clearable: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  emptyText: String,
  filterable: Boolean,
  noMatchText: String
})

const focused = ref(false)
const modelValue = defineModel<SelectValue>({
  type: [String, Number, Boolean],
  default: ''
})
const options = ref<Record<string, SelectValue>>({})
const displayValue = computed(() => {
  const v = options.value[String(modelValue.value)] ?? modelValue.value
  return typeof v === 'boolean' ? String(v) : v
})
const isEmpty = computed(() => Object.keys(options.value).length === 0)
const defaultEmptyText = computed(() => zenless?.locale?.data?.select?.empty || zhCn.data.select?.empty)
const hasValue = computed(() => isValidValue(modelValue.value) && modelValue.value !== '')
const hiddenValue = computed(() => (hasValue.value ? String(modelValue.value) : ''))

const dropdownRef = ref<{
  open: () => Promise<void>
  highlight: (which: 'first') => void
} | null>(null)
const query = ref('')
const searching = computed(() => props.filterable && focused.value)
const matchesQuery = (label: SelectValue) => {
  const q = query.value.trim().toLowerCase()
  return !props.filterable || !q || String(label).toLowerCase().includes(q)
}
const noMatch = computed(() => (
  props.filterable && query.value.trim() !== '' && !Object.values(options.value).some(matchesQuery)
))
const defaultNoMatchText = computed(() => zenless?.locale?.data?.select?.noMatch || zhCn.data.select?.noMatch)
const handleQuery = async (value: string | number) => {
  if (!props.filterable) return
  query.value = String(value)
  await dropdownRef.value?.open()
  await nextTick()
  dropdownRef.value?.highlight('first')
}
let opening = false
const handleInputKeydown = (event: KeyboardEvent) => {
  if (!props.filterable || props.disabled || searching.value) return
  if (event.key.length !== 1 || event.key === ' ' || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
  event.preventDefault()
  const next = opening ? query.value + event.key : event.key
  opening = true
  handleQuery(next).finally(() => {
    opening = false
  })
}
const handleInputClick = (event: MouseEvent) => {
  if (searching.value) event.stopPropagation()
}
const emit = defineEmits<{
  change: [value: SelectValue]
  clear: []
}>()

const handleTrigger = (value: boolean) => {
  focused.value = value
  if (!value) query.value = ''
}
const focusVisible = ref(false)
const pointerFocus = ref(false)
const handleFocusin = (evt: FocusEvent) => {
  const fromPointer = pointerFocus.value
  pointerFocus.value = false
  if (!(evt.target as HTMLElement | null)?.classList?.contains('z-input__inner')) return
  focusVisible.value = !fromPointer
}
const handleFocusout = (evt: FocusEvent) => {
  if (!(evt.target as HTMLElement | null)?.classList?.contains('z-input__inner')) return
  focusVisible.value = false
  pointerFocus.value = false
}
const handleCommand = (value: SelectValue) => {
  modelValue.value = value
  emit('change', value)
}
const handleClear = () => {
  modelValue.value = ''
  emit('clear')
}

provide(selectContextKey, {
  selected: modelValue,
  options,
  matchesQuery
})
</script>

<style>
@import './select.scss';
</style>