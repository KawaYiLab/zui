<template>
  <component
    :is="Radio"
    v-bind="props"
    mode="radio"
    shape="button"
    @update:model-value="emit('update:modelValue', $event)"
    @change="emit('change', $event)"
  >
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import Radio from '../radio'
import { radioItemProps } from '../radio/props'
import type { RadioGroupValue } from '../radio/constants'

defineOptions({
  name: 'ZRadioButton'
})

const props = defineProps(radioItemProps)

const emit = defineEmits<{
  'update:modelValue': [value: RadioGroupValue | undefined]
  change: [value: RadioGroupValue | undefined]
}>()
</script>
