<template>
  <span
    :class="['z-now-loading', `z-now-loading--${color}`, { 'is-text-only': !bangboo }]"
    :style="loadingStyle"
    role="status"
    :aria-label="label ?? translate(zenless, 'a11y.loading')"
  >
    <span class="z-now-loading__text"></span>
    <z-bangboo v-if="bangboo" :color="color"></z-bangboo>
  </span>
</template>

<script setup lang="ts">
import ZBangboo from '../bangboo/bangboo.vue'
import { computed } from 'vue'
import type { CSSProperties, PropType } from 'vue'
import { useZenless } from 'zui/index'
import { oneOf, toCssLength } from '@src/utils'
import { translate } from '@src/utils/locale'
import { bangbooColors, type BangbooColor } from '../bangboo/constants'

defineOptions({
  name: 'ZNowLoading'
})

const zenless = useZenless()
const props = defineProps({
  size: [Number, String],
  color: {
    type: String as PropType<BangbooColor>,
    default: 'white',
    validator: oneOf(bangbooColors)
  },
  bangboo: {
    type: Boolean,
    default: true
  },
  speed: {
    type: Number,
    validator: (value: number) => value > 0
  },
  label: String
})

const loadingStyle = computed(() => {
  const style: CSSProperties & Record<string, string | number> = {}
  if (props.size !== undefined) style['--z-now-loading-size'] = toCssLength(props.size)
  if (props.speed) style['--z-bangboo-speed'] = props.speed
  return style
})
</script>

<style>
@import './now-loading.scss';
</style>
