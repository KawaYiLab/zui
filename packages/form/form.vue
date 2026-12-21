<template>
  <form :class="['z-form', {
    'is-inline': inline,
    'is-bold': zenless.isBold
  }]" @submit.prevent="handleSubmit">
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { useZenless } from 'zui/index'
import type { PropType } from 'vue'
import { oneOf } from '@src/utils'
import { formLabelPositions, formContextKey, type FormLabelPosition } from './constants'

defineOptions({
  name: 'ZForm'
})

const props = defineProps({
  inline: Boolean,
  labelWidth: [String, Number],
  labelPosition: {
    type: String as PropType<FormLabelPosition>,
    validator: oneOf(formLabelPositions)
  }
})

const zenless = useZenless()
const emit = defineEmits<{
  submit: [evt: Event]
}>()
const handleSubmit = (evt: Event) => emit('submit', evt)

provide(formContextKey, {
  props
})
</script>

<style>
@import './form.scss';
</style>