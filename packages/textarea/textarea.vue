<template>
  <component
    :is="Input"
    ref="inputRef"
    v-bind="{ ...$attrs, ...forwarded }"
    type="textarea"
    @update:model-value="emit('update:modelValue', $event)"
    @focus="emit('focus', $event)"
    @blur="emit('blur', $event)"
    @change="emit('change', $event)"
    @input="emit('input', $event)"
  ></component>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Input from '../input'
import type InputComponent from '../input/input.vue'
import { textareaProps } from '../input/props'

defineOptions({
  name: 'ZTextarea',
  inheritAttrs: false
})

const props = defineProps({
  ...textareaProps,
  modelValue: [String, Number]
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | undefined]
  focus: [evt: FocusEvent]
  blur: [evt: FocusEvent]
  change: [value: string]
  input: [value: string]
}>()

const forwarded = computed(() => {
  const { modelValue, ...rest } = props
  return modelValue === undefined ? rest : { ...rest, modelValue }
})

const inputRef = ref<InstanceType<typeof InputComponent> | null>(null)
const focus = () => inputRef.value?.focus()
const blur = () => inputRef.value?.blur()
const textarea = computed(() => inputRef.value?.textarea ?? null)
defineExpose({ focus, blur, textarea })
</script>
