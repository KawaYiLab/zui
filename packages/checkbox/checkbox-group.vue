<template>
  <component
    :is="RadioGroup"
    v-bind="forwarded"
    mode="checkbox"
    @update:model-value="emit('update:modelValue', $event)"
    @change="emit('change', $event)"
  >
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'
import RadioGroup from '../radio-group'
import { radioGroupItemProps } from '../radio/props'
import type { RadioGroupValue, RadioValue } from '../radio/constants'

defineOptions({
  name: 'ZCheckboxGroup'
})

const props = defineProps({
  ...radioGroupItemProps,
  modelValue: Array as PropType<RadioValue[]>
})

const emit = defineEmits<{
  'update:modelValue': [value: RadioGroupValue | undefined]
  change: [value: RadioGroupValue | undefined]
}>()

const forwarded = computed(() => {
  const { modelValue, ...rest } = props
  return modelValue === undefined ? rest : { ...rest, modelValue }
})
</script>
