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
          :aria-pressed="passwordVisible"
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

<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch, type CSSProperties, type InputHTMLAttributes, type PropType } from 'vue'
import { useZenless } from 'zui/index'
import { zenlessSizes } from '../constants'
import calcTextareaHeight from '@src/utils/textarea-height'
import { isValidValue, oneOf } from '@src/utils/index'
import type { ZenlessSize } from '@src/types'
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
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  prefixIcon: String,
  suffixIcon: String,
  autocomplete: {
    type: String,
    default: 'off'
  },
  autofocus: Boolean,
  readonly: Boolean,
  textAlign: String as PropType<CSSProperties['textAlign']>,
  autoSize: Boolean,
  id: String,
  ariaLabel: String,
  ariaInvalid: [Boolean, String] as PropType<InputHTMLAttributes['aria-invalid']>,
  inputmode: String as PropType<InputHTMLAttributes['inputmode']>,
  enterkeyhint: String as PropType<InputHTMLAttributes['enterKeyHint']>
})

const modelValue = defineModel<string | number>({
  type: [String, Number]
})

const formItem = inject(formItemContextKey, null)
const formItemId = formItem ? formItem.claimId(props.id) : undefined
const inputId = computed(() => props.id ?? formItemId)
const claimedItem = formItemId ? formItem : null
const nativeAriaInvalid = computed<InputHTMLAttributes['aria-invalid']>(() => (
  claimedItem?.invalid?.value ? 'true' : props.ariaInvalid
))
const nativeAriaDescribedby = computed(() => claimedItem?.describedBy?.value || undefined)

const textareaRef = ref<HTMLTextAreaElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const textareaHeight = ref<number>()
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
const emit = defineEmits<{
  focus: [evt: FocusEvent]
  blur: [evt: FocusEvent]
  change: [value: string]
  input: [value: string]
  clear: [value: string]
}>()

const setInputValue = (value: string | number) => {
  nextTick(() => {
    const input = textareaRef.value || inputRef.value
    if (!input) return
    if (input.value === String(value)) return
    input.value = String(value)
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
const syncValue = (value: string | number) => {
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
let resizeObserver: ResizeObserver | null = null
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
const handlePointerDown = (evt: PointerEvent) => {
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

const handleFocus = (evt: FocusEvent) => {
  focused.value = true
  emit('focus', evt)
}
const handleBlur = (evt: FocusEvent) => {
  focused.value = false
  emit('blur', evt)
}
const handleChange = (evt: Event) => {
  emit('change', (evt.target as HTMLInputElement).value)
}
const handleInput = (evt: Event) => {
  const value = (evt.target as HTMLInputElement).value
  modelValue.value = value
  emit('input', value)
}
const handlePwdVisible = () => {
  const input = inputRef.value
  const start = input?.selectionStart
  const end = input?.selectionEnd
  passwordVisible.value = !passwordVisible.value
  nextTick(() => {
    if (input) {
      input.focus()
      input.setSelectionRange(start ?? null, end ?? null)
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