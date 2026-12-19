<template>
  <div
    :class="['z-radio-group', { 'is-vertical': direction === 'vertical', 'has-gap': gapValue != null }]"
    :role="mode === 'checkbox' ? 'group' : 'radiogroup'"
    :aria-orientation="direction === 'vertical' && mode !== 'checkbox' ? 'vertical' : undefined"
    :style="gapValue != null ? { gap: gapValue } : null"
  >
    <slot></slot>
  </div>
</template>

<script setup>
import { computed, provide } from 'vue'
import { generateId } from '@src/utils'
import { radioModes, radioGroupContextKey } from './constants'
import { zenlessSizes } from '../constants'

defineOptions({
  name: 'ZRadioGroup'
})

const props = defineProps({
  disabled: Boolean,
  size: {
    type: String,
    validator: (v) => zenlessSizes.includes(v)
  },
  min: Number,
  max: Number,
  mode: {
    type: String,
    default: 'radio',
    validator: (v) => radioModes.includes(v)
  },
  direction: {
    type: String,
    default: 'horizontal',
    validator: (v) => ['horizontal', 'vertical'].includes(v)
  },
  gap: [String, Number]
})

const gapValue = computed(() => (
  props.gap == null || props.gap === '' ? null : (typeof props.gap === 'number' ? `${props.gap}px` : props.gap)
))

const modelValue = defineModel({
  type: [String, Number, Boolean, Array]
})

const emit = defineEmits(['change'])
const changeEvent = (value) => {
  modelValue.value = value
  emit('change', value)
}

const name = `z-radio-group-${generateId()}`

provide(radioGroupContextKey, {
  name,
  modelValue,
  props,
  changeEvent
})
</script>

<style scoped>
@import './radio-group.scss';
</style>