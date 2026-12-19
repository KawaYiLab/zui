<template>
  <label ref="rootRef" :style="segStyle" :class="['z-radio', {
    'z-checkbox': isCheckbox,
    'is-checkbox': isCheckbox,
    'is-button': isButtonShape,
    'is-segment': isSegment,
    [`z-radio--${radioSize}`]: radioSize,
    'is-checked': isChecked,
    'is-disabled': isDisabled,
    'is-bold': zenless.isBold
  }]">
    <input
      ref="radioRef"
      :type="mode"
      class="z-radio__original"
      :name="inputName"
      :value="actualValue"
      v-model="modelValue"
      :disabled="isDisabled"
      :checked="isChecked"
    >
    <span v-if="!isButtonShape" class="z-radio__input" aria-hidden="true">
      <template v-if="isCheckbox">
        <Transition name="z-radio-mark">
          <span v-show="isChecked" class="z-radio__check">
            <span class="z-radio__bar z-radio__bar--lk"></span>
            <span class="z-radio__bar z-radio__bar--rk"></span>
            <span class="z-radio__bar z-radio__bar--lg"></span>
            <span class="z-radio__bar z-radio__bar--rg"></span>
          </span>
        </Transition>
        <Transition name="z-radio-mark">
          <span v-show="!isChecked && indeterminate" class="z-radio__minus"></span>
        </Transition>
      </template>
      <Transition v-else name="z-radio-mark">
        <span v-show="isChecked" class="z-radio__dot"></span>
      </Transition>
    </span>
    <span
      :class="['z-radio__label', { 'is-italic': isButtonShape && zenless.isItalic }]"
    >
      <slot v-if="$slots.default"></slot>
      <template v-else>{{ label }}</template>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch, watchEffect, type PropType } from 'vue'
import type { ZenlessSize } from '@src/types'
import { generateId, oneOf } from '@src/utils'
import { radioModes, radioShapes, radioGroupContextKey, type RadioMode, type RadioShape, type RadioGroupValue, type RadioValue } from './constants'
import { zenlessSizes } from '../constants'
import { useZenless } from 'zui/index'

defineOptions({
  name: 'ZRadio'
})

const zenless = useZenless()
const radioGroup = inject(radioGroupContextKey, null)
const props = defineProps({
  modelValue: [String, Number, Boolean],
  value: [String, Number],
  disabled: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  mode: {
    type: String as PropType<RadioMode>,
    default: 'radio',
    validator: oneOf(radioModes)
  },
  name: String,
  shape: {
    type: String as PropType<RadioShape>,
    default: 'label',
    validator: oneOf(radioShapes)
  },
  indeterminate: Boolean,
  label: [String, Number]
})
const radioRef = ref<HTMLInputElement | null>(null)
const actualValue = computed(() => props.value ?? generateId())
const radioSize = computed(() => (
  props.size || (radioGroup && radioGroup.props.size)
))
const isCheckbox = computed(() => props.mode === 'checkbox')
const isChecked = computed(() => (
  isCheckbox.value ? !!modelValue.value : (modelValue.value === actualValue.value)
))
const groupCount = () => {
  const v = radioGroup?.modelValue.value
  return Array.isArray(v) ? v.length : 0
}
const isLimited = computed(() => (
  !!radioGroup && ((radioGroup.props.min! > 0 && groupCount() <= radioGroup.props.min! && isChecked.value) || (
    radioGroup.props.max! > 0 && groupCount() >= radioGroup.props.max! && !isChecked.value
  ))
))
const isDisabled = computed(() => (
  (radioGroup && radioGroup.props.disabled) || props.disabled || (
    isCheckbox.value && isLimited.value
  )
))
const isButtonShape = computed(() => props.shape === 'button')
const isSegment = computed(() => !!radioGroup && isButtonShape.value && !isCheckbox.value)
const inputName = computed(() => props.name ?? radioGroup?.name)

watchEffect(() => {
  if (radioRef.value) radioRef.value.indeterminate = isCheckbox.value && !isChecked.value && !!props.indeterminate
})

const rootRef = ref<HTMLElement | null>(null)
const segX = ref(0)
const segStyle = computed(() => (isSegment.value ? { '--seg-x': `${segX.value}px` } : undefined))
let segObserver: ResizeObserver | null = null
const measureSeg = () => {
  const el = rootRef.value
  const group = el?.parentElement
  if (!el || !group) return
  segX.value = Math.round((el.getBoundingClientRect().left - group.getBoundingClientRect().left) * 100) / 100
}
const stopSegObserver = () => {
  segObserver?.disconnect()
  segObserver = null
}
const startSegObserver = () => {
  stopSegObserver()
  if (!isSegment.value || !rootRef.value?.parentElement) return
  measureSeg()
  if (typeof ResizeObserver !== 'undefined') {
    segObserver = new ResizeObserver(measureSeg)
    segObserver.observe(rootRef.value.parentElement)
    segObserver.observe(rootRef.value)
  }
}
onMounted(startSegObserver)
watch(isSegment, startSegObserver, { flush: 'post' })

onBeforeUnmount(() => {
  stopSegObserver()
})

const emit = defineEmits(['update:modelValue', 'change'])

const modelValue = computed<RadioGroupValue | undefined>({
  get() {
    if (radioGroup) {
      if (isCheckbox.value) {
        return radioGroup.modelValue.value instanceof Array
          && radioGroup.modelValue.value.includes(actualValue.value)
      }
      return radioGroup.modelValue.value
    }
    return props.modelValue
  },
  set(val: RadioGroupValue | undefined) {
    if (radioGroup) {
      if (isCheckbox.value) {
        const current = radioGroup.modelValue.value
        const checkedVal: RadioValue[] = Array.isArray(current) ? [...current] : []
        if (val) {
          checkedVal.push(actualValue.value)
        } else {
          const index = checkedVal.indexOf(actualValue.value)
          if (index > -1) checkedVal.splice(index, 1)
        }
        radioGroup.changeEvent(checkedVal)
      } else {
        radioGroup.changeEvent(val)
      }
    } else {
      emit('update:modelValue', val)
      emit('change', val)
    }
  },
})
</script>

<style scoped>
@import './radio.scss';
</style>
