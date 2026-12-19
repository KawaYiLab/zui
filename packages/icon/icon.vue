<template>
  <i :class="['z-icon', {
    [`z-icon-${name}`]: name,
    [`z-icon--${iconType}`]: iconType
  }]" :style="iconStyle"></i>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CSSProperties } from 'vue'
import type { ZenlessColor } from '@src/types'
import { zenlessColors } from '../constants'

defineOptions({
  name: 'ZIcon'
})

const props = defineProps({
  name: String,
  size: [Number, String],
  color: String
})

const isThemeColor = (color: string | undefined): color is ZenlessColor =>
  !!color && (zenlessColors as readonly string[]).includes(color)
const iconType = computed(() => (isThemeColor(props.color) ? props.color : undefined))
const iconStyle = computed(() => {
  const style: CSSProperties = {}
  if (props.size) style.fontSize = `${props.size}${typeof props.size === 'number' ? 'px' : ''}`
  if (props.color && !isThemeColor(props.color)) style.color = props.color
  return style
})
</script>

<style scoped>
@import './icon.scss';
</style>