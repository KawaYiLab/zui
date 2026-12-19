<template>
  <div
    :class="['z-select', `z-select--${size || 'default'}`, {
      'is-focused': focused,
      'is-focus-visible': focusVisible && !disabled,
      'is-disabled': disabled,
      'is-italic': zenless.isItalic
    }]"
    @pointerdown="pointerFocus = true"
    @focusin="handleFocusin"
    @focusout="handleFocusout"
  >
    <z-dropdown
      class="z-select__wrap"
      trigger="click"
      :size="size"
      :disabled="disabled"
      eager
      popup-role="listbox"
      @trigger="handleTrigger"
      @command="handleCommand"
    >
      <z-input
        class="z-select__input"
        readonly
        :size="size"
        :name="name"
        :value="displayValue"
        :disabled="disabled"
        :clearable="clearable"
        :placeholder="placeholder"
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
          <slot></slot>
        </z-scrollbar>
      </template>
    </z-dropdown>
  </div>
</template>

<script setup>
import { ref, provide, computed } from 'vue'
import { zenlessSizes } from '../constants'
import { selectContextKey } from './constants'
import { useZenless } from 'zenless-ui/index'
import { zhCn } from 'zenless-ui/locale/index'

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
    type: String,
    validator: (v) => zenlessSizes.includes(v)
  },
  emptyText: String
})

const focused = ref(false)
const modelValue = defineModel({
  type: [String, Number, Boolean],
  default: ''
})
const options = ref({})
const displayValue = computed(() => {
  const v = options.value[modelValue.value] ?? modelValue.value
  return typeof v === 'boolean' ? String(v) : v
})
const isEmpty = computed(() => Object.keys(options.value).length === 0)
const defaultEmptyText = computed(() => zenless?.locale?.data?.select?.empty || zhCn.data.select.empty)
const emit = defineEmits(['change', 'clear'])

const handleTrigger = (value) => {
  focused.value = value
}
const focusVisible = ref(false)
const pointerFocus = ref(false)
const handleFocusin = (evt) => {
  const fromPointer = pointerFocus.value
  pointerFocus.value = false
  if (!evt.target.classList?.contains('z-input__inner')) return
  focusVisible.value = !fromPointer
}
const handleFocusout = (evt) => {
  if (!evt.target.classList?.contains('z-input__inner')) return
  focusVisible.value = false
  pointerFocus.value = false
}
const handleCommand = (value) => {
  modelValue.value = value
  emit('change', value)
}
const handleClear = () => {
  modelValue.value = ''
  emit('clear')
}

provide(selectContextKey, {
  selected: modelValue,
  options
})
</script>

<style scoped>
@import './select.scss';
</style>