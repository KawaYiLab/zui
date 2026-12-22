<template>
  <div :class="['z-scrollbar', { 'is-overflow-x': isOverflowX, 'is-overflow-y': isOverflowY }]">
    <div ref="wrapRef" class="z-scrollbar__wrap" @scroll="handleScroll">
      <div ref="resizeRef" class="z-scrollbar__view">
        <slot></slot>
      </div>
      <Bar v-show="!hideScroll && (fixedAxis.x || isOverflowX)" horizontal :move="moveX" :size="sizeWidth"></Bar>
      <Bar v-show="!hideScroll && (fixedAxis.y || isOverflowY)" :move="moveY" :size="sizeHeight"></Bar>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, onBeforeUnmount, computed, provide, type PropType } from 'vue'
import { throttle } from '@src/utils/timing'
import Bar from './bar.vue'
import { addResizeListener, removeResizeListener } from '@src/utils/resize-event'
import { scrollbarContextKey } from './constants'

defineOptions({
  name: 'ZScrollbar'
})

const props = defineProps({
  fixed: {
    type: [Boolean, Object] as PropType<boolean | { x?: boolean; y?: boolean }>,
    default: () => ({ y: true })
  },
  hideScroll: Boolean,
  resizable: {
    type: Boolean,
    default: true
  }
})

const wrapRef = ref<HTMLElement | null>(null)
const resizeRef = ref<HTMLElement | null>(null)
const moveX = ref(0)
const moveY = ref(0)
const sizeWidth = ref('')
const sizeHeight = ref('')
const isOverflowY = ref(false)
const isOverflowX = ref(false)
const fixedAxis = computed(() => {
  const axis = { y: true, x: false }
  const fixed = props.fixed
  if (typeof fixed === 'boolean') {
    axis.x = fixed
    axis.y = fixed
  } else if (fixed && typeof fixed === 'object') {
    if ('x' in fixed) axis.x = !!fixed.x
    if ('y' in fixed) axis.y = !!fixed.y
  }
  if (!axis.x) axis.x = isOverflowX.value
  if (!axis.y) axis.y = isOverflowY.value
  return axis
})

const updateMoves = () => {
  const wrap = wrapRef.value
  if (!wrap) return
  moveX.value = wrap.clientWidth ? wrap.scrollLeft * 100 / wrap.clientWidth : 0
  moveY.value = wrap.clientHeight ? wrap.scrollTop * 100 / wrap.clientHeight : 0
}
const updateSizes = () => {
  if (props.hideScroll) return
  const wrap = wrapRef.value
  if (!wrap) return
  const content = resizeRef.value
  if (!content) return
  isOverflowX.value = wrap.clientWidth < content.clientWidth
  isOverflowY.value = wrap.clientHeight < content.clientHeight
  const widthPercentage = wrap.clientWidth * 100 / wrap.scrollWidth
  const heightPercentage = wrap.clientHeight * 100 / wrap.scrollHeight
  sizeWidth.value = widthPercentage < 100 ? `${widthPercentage}%` : '100%'
  sizeHeight.value = heightPercentage < 100 ? `${heightPercentage}%` : '100%'
  updateMoves()
}
nextTick(() => {
  if (props.resizable) {
    addResizeListener(resizeRef.value, updateSizes)
    addResizeListener(wrapRef.value, updateSizes)
  } else {
    updateSizes()
  }
})
onBeforeUnmount(() => {
  removeResizeListener(resizeRef.value, updateSizes)
  removeResizeListener(wrapRef.value, updateSizes)
})

const handleScroll = throttle(16, () => {
  if (props.hideScroll) return
  updateMoves()
})

provide(scrollbarContextKey, {
  wrapRef,
  fixedAxis
})

defineExpose({
  scrollTarget: wrapRef
})
</script>

<style>
@import './scrollbar.scss';
</style>