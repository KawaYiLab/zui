<template>
  <div
    ref="rootRef"
    :class="['z-tooltip', {
      [`at-${placement}`]: placement,
      'is-visible': visible || keyboardOpen,
      'is-disabled': disabled
    }]"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown.esc="keyboardOpen = false"
  >
    <slot></slot>
    <div class="z-tooltip__layer">
      <div class="z-tooltip__arrow" aria-hidden="true"></div>
      <div :id="tooltipId" :class="['z-tooltip__popper', { 'is-bold': zenless.isBold }]" role="tooltip">
        <slot v-if="$slots.content" name="content"></slot>
        <span v-else>{{ content }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUpdated } from 'vue'
import { useZenless } from 'zenless-ui/index'
import { generateId } from '@src/utils'
import { tooltipPlacements } from './constants'

defineOptions({
  name: 'ZTooltip'
})

const zenless = useZenless()
const props = defineProps({
  content: String,
  placement: {
    type: String,
    validator: (v) => tooltipPlacements.includes(v)
  },
  visible: Boolean,
  disabled: Boolean
})

const rootRef = ref(null)
const tooltipId = `z-tooltip-${generateId()}`

const keyboardOpen = ref(false)
const onFocusIn = (event) => {
  if (props.disabled) return
  keyboardOpen.value = event.target.matches?.(':focus-visible') ?? false
}
const onFocusOut = () => {
  keyboardOpen.value = false
}

const linkTrigger = () => {
  const trigger = rootRef.value?.firstElementChild
  if (trigger && !trigger.classList.contains('z-tooltip__layer')) {
    trigger.setAttribute('aria-describedby', tooltipId)
  }
}
onMounted(linkTrigger)
onUpdated(linkTrigger)
</script>

<style scoped>
@import './tooltip.scss';
</style>
