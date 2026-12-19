<template>
  <div :class="['z-pattern', {
    [`z-pattern--${type}`]: type,
    'is-bold': zenless.isBold
  }]">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { useZenless } from 'zui/index'
import type { PropType } from 'vue'
import { oneOf } from '@src/utils'
import { patternTypes, type PatternType } from './constants'

defineOptions({
  name: 'ZPattern'
})

const zenless = useZenless()
defineProps({
  type: {
    type: String as PropType<PatternType>,
    validator: oneOf(patternTypes)
  }
})
</script>

<style scoped>
@import './pattern.scss';
</style>