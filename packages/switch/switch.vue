<template>
  <label :class="['z-switch', {
    'is-bold': zenless.isBold,
    'is-checked': modelValue,
    'is-disabled': disabled
  }]">
    <input
      type="checkbox"
      role="switch"
      class="z-switch__input"
      :name="name"
      :value="actualValue"
      v-model="modelValue"
      :aria-checked="!!modelValue"
      :aria-label="ariaLabel"
      :tabindex="tabindex"
      :disabled="disabled"
      @change="handleChange"
    >
    <span class="z-switch__focus" aria-hidden="true"></span>
    <span class="z-switch__track" aria-hidden="true"></span>
    <span class="z-switch__label z-switch__label--on" aria-hidden="true">ON</span>
    <span class="z-switch__label z-switch__label--off" aria-hidden="true">OFF</span>
    <span class="z-switch__handle" aria-hidden="true"></span>
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useZenless } from 'zui/index'
import { generateId } from '@src/utils'

defineOptions({
  name: 'ZSwitch'
})

const zenless = useZenless()
const props = defineProps({
  value: [String, Number],
  name: String,
  disabled: Boolean,
  ariaLabel: String,
  tabindex: [String, Number]
})

const actualValue = computed(() => props.value ?? generateId())
const modelValue = defineModel<boolean>({ default: false })

const emit = defineEmits<{
  change: [value: boolean]
}>()
const handleChange = () => {
  emit('change', modelValue.value)
}
</script>

<style>
@import './switch.scss';
</style>
