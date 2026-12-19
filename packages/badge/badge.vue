<template>
  <div :class="['z-badge', {
    'is-bold': zenless.isBold,
    'z-badge--default': !type,
    [`z-badge--${type}`]: type,
    'z-badge--dot': isDot,
    'z-badge--new': isNew && !isDot
  }]">
    <slot></slot>
    <sup v-if="isNew && !isDot" class="z-badge__content"><span
      v-for="(ch, i) in newText"
      :key="i"
      class="z-badge__letter"
    >{{ ch }}</span></sup>
    <sup v-else ref="contentRef" class="z-badge__content">{{ isDot ? '' : value }}</sup>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, nextTick } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { zenlessColors } from '../constants'

defineOptions({
  name: 'ZBadge'
})

const zenless = useZenless()
const props = defineProps({
  type: {
    type: String,
    validator: (v) => zenlessColors.includes(v)
  },
  isDot: Boolean,
  value: [String, Number],
  isNew: Boolean
})
const newText = ['N', 'E', 'W', '!']

const contentRef = ref(null)
const bump = () => {
  const el = contentRef.value
  if (!el) return
  el.classList.remove('is-bump')
  void el.offsetWidth
  el.classList.add('is-bump')
}
watch(() => props.value, bump)
onMounted(() => {
  if (props.isDot) bump()
})
watch(() => props.isDot, (on) => {
  if (on) nextTick(bump)
})
</script>

<style scoped>
@import './badge.scss';
</style>
