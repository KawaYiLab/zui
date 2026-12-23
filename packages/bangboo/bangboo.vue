<template>
  <span
    :class="['z-bangboo', `z-bangboo--${color}`]"
    :style="bangbooStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <span class="z-bangboo__strip"></span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CSSProperties, PropType } from 'vue'
import { oneOf, toCssLength } from '@src/utils'
import { bangbooColors, type BangbooColor } from './constants'

defineOptions({
  name: 'ZBangboo'
})

const props = defineProps({
  size: [Number, String],
  color: {
    type: String as PropType<BangbooColor>,
    default: 'white',
    validator: oneOf(bangbooColors)
  },
  speed: {
    type: Number,
    validator: (value: number) => value > 0
  },
  label: String
})

const bangbooStyle = computed(() => {
  const style: CSSProperties & Record<string, string | number> = {}
  if (props.size !== undefined) style['--z-bangboo-size'] = toCssLength(props.size)
  if (props.speed) style['--z-bangboo-speed'] = props.speed
  return style
})
</script>

<style>
@import './bangboo.scss';
</style>
