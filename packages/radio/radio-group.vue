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
import { useZId } from '@src/utils'
import { radioGroupContextKey, type RadioGroupValue } from './constants'
import { radioGroupProps } from './props'

defineOptions({
  name: 'ZRadioGroup'
})

const props = defineProps(radioGroupProps)

const gapValue = computed(() => (
  props.gap == null || props.gap === '' ? null : (typeof props.gap === 'number' ? `${props.gap}px` : props.gap)
))

const modelValue = defineModel<RadioGroupValue>()

const emit = defineEmits<{
  change: [value: RadioGroupValue | undefined]
}>()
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

<style>
@import './radio-group.scss';
</style>