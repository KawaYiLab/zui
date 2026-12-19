<template>
  <div :class="['z-input', {
    'z-textarea': type === 'textarea',
    [`z-input--${size}`]: size,
    'is-bold': zenless.isBold,
    'is-focused': focused,
    'is-pressed': pressed,
    'is-disabled': disabled,
    'is-readonly': readonly
  }]" @mouseenter="hovering = true" @mouseleave="hovering = false">
    <textarea
      v-if="type === 'textarea'"
      ref="textareaRef"
      :class="['z-textarea__inner', {
        'is-bold': zenless.isBold
      }]"
      :style="{
        height: textareaHeight ? `${textareaHeight}px` : undefined,
        textAlign
      }"
      :id="inputId"
      :name="name"
      :rows="rows"
      :aria-label="ariaLabel"
      :aria-invalid="nativeAriaInvalid"
      :aria-describedby="nativeAriaDescribedby"
      :inputmode="inputmode"
      :enterkeyhint="enterkeyhint"
      :tabindex="tabindex"
      :disabled="disabled"
      :maxlength="maxlength"
      :minlength="minlength"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :autofocus="autofocus"
      :readonly="readonly"
      @pointerdown="handlePointerDown"
      @focus="handleFocus"
      @blur="handleBlur"
      @change="handleChange"
      @input="handleInput"
    ></textarea>
    <template v-else>
      <div v-if="$slots.prepend" class="z-input__prepend">
        <slot name="prepend"></slot>
      </div>
      <div v-if="$slots.prefix || prefixIcon" class="z-input__prefix" @mousedown.prevent>
        <slot v-if="$slots.prefix" name="prefix"></slot>
        <i v-else-if="prefixIcon" :class="`z-icon-${prefixIcon}`" aria-hidden="true"></i>
      </div>
      <input
        ref="inputRef"
        :class="['z-input__inner', {
          'is-bold': zenless.isBold
        }]"
        :style="{ textAlign }"
        :type="type === 'password' ? (passwordVisible ? 'text' : 'password') : type"
        :id="inputId"
        :name="name"
        :aria-label="ariaLabel"
        :aria-invalid="nativeAriaInvalid"
        :aria-describedby="nativeAriaDescribedby"
        :inputmode="inputmode"
        :enterkeyhint="enterkeyhint"
        :tabindex="tabindex"
        :disabled="disabled"
        :maxlength="maxlength"
        :minlength="minlength"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :autofocus="autofocus"
        :readonly="readonly"
        @pointerdown="handlePointerDown"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
        @input="handleInput"
      >
      <div v-if="showPwdVisible || showClear || $slots.suffix || suffixIcon" class="z-input__suffix" @mousedown.prevent>
        <i v-if="showPwdVisible"
          :class="[`z-icon-${passwordVisible ? 'visible' : 'invisible'}`, 'z-input__clear']"
          role="button"
          tabindex="0"
          :aria-label="translate(zenless, passwordVisible ? 'a11y.hidePassword' : 'a11y.showPassword')"
          :aria-pressed="String(passwordVisible)"
          @click="handlePwdVisible"
          @keydown.enter.prevent="handlePwdVisible"
          @keydown.space.prevent="handlePwdVisible"
        ></i>
        <i v-else-if="showClear"
          class="z-icon-error z-input__clear"
          role="button"
          tabindex="-1"
          :aria-label="translate(zenless, 'a11y.clear')"
          @click.stop="handleClear"
        ></i>
        <template v-if="showSuffix">
          <slot v-if="$slots.suffix" name="suffix"></slot>
          <i v-else-if="suffixIcon" :class="`z-icon-${suffixIcon}`" aria-hidden="true"></i>
        </template>
      </div>
      <div v-if="$slots.append" class="z-input__append">
        <slot name="append"></slot>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { zenlessSizes } from '../constants'
import calcTextareaHeight from '@src/utils/textarea-height'
import { isValidValue } from '@src/utils/index'
import { translate } from '@src/utils/locale'
import { formItemContextKey } from '../form/constants'

defineOptions({
  name: 'ZInput'
})

const zenless = useZenless()
const props = defineProps({
  value: [String, Number],
  type: {
    type: String,
    default: 'text'
  },
  name: String,
  disabled: Boolean,
  rows: [String, Number],
  tabindex: [String, Number],
  maxlength: [String, Number],
  minlength: [String, Number],
  placeholder: String,
  clearable: Boolean,
  size: {
    type: String,
    validator: (v) => zenlessSizes.includes(v)
  },
  prefixIcon: String,
  suffixIcon: String,
  autocomplete: {
    type: String,
    default: 'off'
  },
  autofocus: Boolean,
  readonly: Boolean,
  textAlign: String,
  autoSize: Boolean,
  id: String,
  ariaLabel: String,
  ariaInvalid: [Boolean, String],
  inputmode: String,
  enterkeyhint: String
})

const modelValue = defineModel({
  type: [String, Number]
})

const formItem = inject(formItemContextKey, null)
const formItemId = formItem ? formItem.claimId(props.id) : undefined
const inputId = computed(() => props.id ?? formItemId)
const claimedItem = formItemId ? formItem : null
const nativeAriaInvalid = computed(() => (
  claimedItem?.invalid?.value ? 'true' : props.ariaInvalid
))
const nativeAriaDescribedby = computed(() => claimedItem?.describedBy?.value || undefined)

const textareaRef = ref(null)
const inputRef = ref(null)
const textareaHeight = ref()
const focused = ref(!props.disabled && !props.readonly && props.autofocus)
const hovering = ref(false)
const showClear = computed(() => (
  props.clearable && (modelValue.value || props.value) && !props.disabled &&
  (props.readonly ? (focused.value || hovering.value) : true)
))
const showSuffix = computed(() => (
  !showPwdVisible.value && (!showClear.value || props.readonly)
))
const passwordVisible = ref(false)
const showPwdVisible = computed(() => (
  props.type === 'password' && ((modelValue.value || props.value) || !props.disabled && !props.readonly && (focused.value || hovering.value))
))
const emit = defineEmits(['focus', 'blur', 'change', 'input', 'clear'])

const setInputValue = (value) => {
  nextTick(() => {
    const input = textareaRef.value || inputRef.value
    if (!input) return
    if (input.value === value) return
    input.value = value
  })
}
const resizeTextarea = () => {
  if (props.type === 'textarea' && props.autoSize) {
    const height = calcTextareaHeight(textareaRef.value)
    if (height && textareaHeight.value !== height) {
      textareaHeight.value = height
    }
  }
}
const syncValue = (value) => {
  setInputValue(value)
  nextTick(resizeTextarea)
}
watch(() => props.value, (value) => {
  if (!isValidValue(value)) return
  syncValue(value)
}, {
  immediate: true
})
watch(modelValue, (value) => {
  if (!isValidValue(value)) return
  syncValue(value)
})
watch(() => props.autoSize, (on) => {
  if (on) nextTick(resizeTextarea)
  else textareaHeight.value = undefined
})
let resizeObserver = null
let observedWidth = 0
onMounted(() => {
  if (isValidValue(modelValue.value)) {
    setInputValue(modelValue.value)
  }
  nextTick(resizeTextarea)
  if (props.type !== 'textarea') return
  if (typeof ResizeObserver !== 'undefined' && textareaRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0
      if (width === observedWidth) return
      observedWidth = width
      resizeTextarea()
    })
    resizeObserver.observe(textareaRef.value)
  }
  document.fonts?.ready?.then(() => resizeTextarea())
})

const pressed = ref(false)
const release = () => {
  pressed.value = false
  window.removeEventListener('pointerup', release, true)
  window.removeEventListener('pointercancel', release, true)
  window.removeEventListener('blur', release)
}
const handlePointerDown = (evt) => {
  if (props.disabled || props.readonly || evt.button !== 0) return
  pressed.value = true
  window.addEventListener('pointerup', release, true)
  window.addEventListener('pointercancel', release, true)
  window.addEventListener('blur', release)
}
onBeforeUnmount(() => {
  release()
  resizeObserver?.disconnect()
})

const handleFocus = (evt) => {
  focused.value = true
  emit('focus', evt)
}
const handleBlur = (evt) => {
  focused.value = false
  emit('blur', evt)
}
const handleChange = (evt) => {
  emit('change', evt.target.value)
}
const handleInput = (evt) => {
  modelValue.value = evt.target.value
  emit('input', evt.target.value)
}
const handlePwdVisible = () => {
  const input = inputRef.value
  const start = input?.selectionStart
  const end = input?.selectionEnd
  passwordVisible.value = !passwordVisible.value
  nextTick(() => {
    if (input) {
      input.focus()
      input.setSelectionRange(start, end)
    }
  })
}
const focus = () => (textareaRef.value || inputRef.value)?.focus()
const blur = () => (textareaRef.value || inputRef.value)?.blur()
defineExpose({ focus, blur, input: inputRef, textarea: textareaRef })

const handleClear = () => {
  modelValue.value = ''
  setInputValue('')
  emit('input', '')
  emit('change', '')
  emit('clear', '')
}
</script>

<style scoped>
@import './input.scss';
</style>