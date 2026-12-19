<template>
  <div :class="['z-form-item', {
    'is-inline': isInline,
    'is-required': required,
    'is-error': hasError,
    'is-bold': zenless.isBold
  }]">
    <label
      v-if="$slots.label || label || (isInline && form && !form.props.inline)"
      :class="['z-form-item__label', { 'z-form-item__label--top': !isInline }]"
      :for="labelFor"
      :style="labelStyle"
    >
      <slot v-if="$slots.label" name="label"></slot>
      <span v-else>{{ label }}</span>
    </label>
    <div class="z-form-item__content">
      <slot></slot>
    </div>
    <div v-if="hasError" :id="messageId" class="z-form-item__message is-error" role="alert">
      <slot v-if="$slots.error" name="error"></slot>
      <span v-else>{{ error }}</span>
    </div>
    <div v-else-if="hasHint" :id="messageId" class="z-form-item__message">
      <slot v-if="$slots.hint" name="hint"></slot>
      <span v-else>{{ hint }}</span>
    </div>
  </div>
</template>

<script setup>
import { inject, computed, useSlots, provide, ref } from 'vue'
import { generateId } from '@src/utils'
import { useZenless } from 'zenless-ui/index'
import { formContextKey, formItemContextKey } from './constants'

defineOptions({
  name: 'ZFormItem'
})

const props = defineProps({
  label: String,
  required: Boolean,
  labelWidth: [String, Number],
  hint: String,
  error: String
})

const zenless = useZenless()
const form = inject(formContextKey, null)
const slots = useSlots()
const isInline = computed(() => !!form && form.props.labelPosition !== 'top')
const hasError = computed(() => !!(props.error || slots.error))
const hasHint = computed(() => !!(props.hint || slots.hint))

const uid = generateId()
const itemId = `z-form-item-${uid}`
const messageId = `z-form-item-${uid}-message`
const labelFor = ref()
provide(formItemContextKey, {
  claimId: (ownId) => {
    if (labelFor.value) return undefined
    labelFor.value = ownId || itemId
    return labelFor.value
  },
  describedBy: computed(() => (hasError.value || hasHint.value ? messageId : undefined)),
  invalid: hasError
})

const toCssWidth = (w) => (typeof w === 'number' || /^\d+(\.\d+)?$/.test(w) ? `${w}px` : w)
const labelStyle = computed(() => {
  const style = {}
  const labelWidth = props.labelWidth ?? (form && form.props.labelWidth)
  if (labelWidth || labelWidth === 0) style.width = toCssWidth(labelWidth)
  const labelPosition = form && form.props.labelPosition
  labelPosition && Object.assign(style, {
    textAlign: isInline.value ? labelPosition : 'left'
  })
  return style
})
</script>

<style scoped>
@import './form.scss';
</style>
