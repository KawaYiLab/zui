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

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { PropType } from 'vue'
import type { ZenlessSize } from '@src/types'
import { useZId, oneOf } from '@src/utils'
import { radioModes, radioGroupContextKey, type RadioMode, type RadioGroupValue } from './constants'
import { zenlessSizes } from '../constants'

defineOptions({
  name: 'ZRadioGroup'
})

const props = defineProps({
  disabled: Boolean,
  size: {
    type: String as PropType<ZenlessSize>,
    validator: oneOf(zenlessSizes)
  },
  min: Number,
  max: Number,
  mode: {
    type: String as PropType<RadioMode>,
    default: 'radio',
    validator: oneOf(radioModes)
  },
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal',
    validator: oneOf(['horizontal', 'vertical'])
  },
  gap: [String, Number]
})

const gapValue = computed(() => (
  props.gap == null || props.gap === '' ? null : (typeof props.gap === 'number' ? `${props.gap}px` : props.gap)
))

const modelValue = defineModel<RadioGroupValue>()

const emit = defineEmits(['change'])
const changeEvent = (value: RadioGroupValue | undefined) => {
  modelValue.value = value
  emit('change', value)
}

const name = useZId('z-radio-group')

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