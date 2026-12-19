<template>
  <div :class="['z-progress', {
    'z-progress--circle': type === 'circle',
    [`z-progress--${progressType}`]: progressType,
    'is-arrow': arrow && type !== 'circle',
    'is-bold': zenless.isBold
  }]"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="clampedPercent"
  >
    <div v-if="type === 'circle'" class="z-progress__circle" :style="circleStyle">
      <div class="z-progress__content">
        <slot></slot>
      </div>
    </div>
    <div v-else class="z-progress__rail">
      <div class="z-progress__track" :style="trackStyle"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { zenlessColors } from '../constants'
import { useZenless } from 'zenless-ui/index'

defineOptions({
  name: 'ZProgress'
})

const zenless = useZenless()
const props = defineProps({
  type: String,
  size: [Number, String],
  percent: Number,
  color: String,
  arrow: Boolean
})

const clampedPercent = computed(() => Math.min(100, Math.max(0, Number(props.percent) || 0)))
const progressType = computed(() => {
  if (zenlessColors.includes(props.color)) {
    return props.color
  }
})
const circleStyle = computed(() => {
  const style = {}
  props.size && Object.assign(style, {
    width: `${props.size}${typeof props.size === 'number' ? 'px' : ''}`,
    height: `${props.size}${typeof props.size === 'number' ? 'px' : ''}`
  })
  props.color && !zenlessColors.includes(props.color) && Object.assign(style, {
    color: props.color
  })
  Object.assign(style, {
    '--z-progress-percent': `${clampedPercent.value}%`
  })
  return style
})
const trackStyle = computed(() => {
  const style = {}
  props.color && !zenlessColors.includes(props.color) && Object.assign(style, {
    background: props.color
  })
  Object.assign(style, {
    width: `calc((100% - 100cqh * 16 / 42) * ${clampedPercent.value / 100})`
  })
  return style
})
</script>

<style scoped>
@import './progress.scss';
</style>