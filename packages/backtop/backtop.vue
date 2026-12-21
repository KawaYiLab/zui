<template>
  <Transition name="z-backtop">
    <z-button
      v-show="isVisible"
      class="z-backtop"
      size="extra"
      circle
      icon="g-arrow-flat-top"
      :aria-label="translate(zenless, 'a11y.backtop')"
      :style="{
        right: `${right}px`,
        bottom: `${bottom}px`
      }"
      @click="handleBacktopClick"
    ></z-button>
  </Transition>
</template>

<script setup lang="ts">
import ZButton from '../button/button.vue'
import { ref, watch, type PropType } from 'vue'
import { useZenless } from 'zui/index'
import { translate } from '@src/utils/locale'

defineOptions({
  name: 'ZBacktop'
})

const props = defineProps({
  target: Object as PropType<HTMLElement | null>,
  visibleHeight: {
    type: Number,
    default: 200
  },
  right: {
    type: Number,
    default: 60
  },
  bottom: {
    type: Number,
    default: 40
  }
})

const zenless = useZenless()
const isVisible = ref(false)

const handleTargetScroll = () => {
  if (!props.target) return
  if (props.target.scrollTop >= props.visibleHeight && !isVisible.value) {
    isVisible.value = true
  } else if (props.target.scrollTop < props.visibleHeight && isVisible.value) {
    isVisible.value = false
  }
}

const isDocumentTarget = (target: HTMLElement) =>
  target === document.documentElement || target === document.body

const observeDocument = (onCleanup: (fn: () => void) => void) => {
  const marker = document.createElement('div')
  marker.setAttribute('aria-hidden', 'true')
  marker.style.cssText = `position:absolute;top:${props.visibleHeight}px;left:0;width:1px;height:1px;pointer-events:none;visibility:hidden`
  document.body.appendChild(marker)
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry) return
    isVisible.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
  })
  observer.observe(marker)
  onCleanup(() => {
    observer.disconnect()
    marker.remove()
  })
}

watch(() => props.target, (target, _previous, onCleanup) => {
  if (!target) {
    isVisible.value = false
    return
  }
  if (isDocumentTarget(target) && typeof IntersectionObserver !== 'undefined') {
    observeDocument(onCleanup)
    return
  }
  handleTargetScroll()
  target.addEventListener('scroll', handleTargetScroll, { passive: true })
  onCleanup(() => target.removeEventListener('scroll', handleTargetScroll))
}, { immediate: true })

const handleBacktopClick = () => {
  if (props.target) {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    props.target.scrollTo({
      top: 0,
      behavior: reduce ? 'auto' : 'smooth'
    })
  }
}

</script>

<style lang="scss">
@layer zui {
  .z-backtop {
    position: fixed;
    right: 60px;
    bottom: 40px;
    z-index: 10;
  }
  .z-backtop .z-button__icon.z-icon-g-arrow-flat-top {
    width: 28px;
    height: 8px;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
  }
  .z-backtop-enter-active {
    transition: opacity var(--z-duration-base) ease-out,
                translate var(--z-duration-slow) var(--z-ease-spring),
                scale var(--z-duration-slow) var(--z-ease-spring);
  }
  .z-backtop-leave-active {
    transition: opacity var(--z-duration-fast) var(--z-ease-in),
                scale var(--z-duration-fast) var(--z-ease-in);
  }
  .z-backtop-enter-from {
    opacity: 0;
    translate: 0 16px;
    scale: 0.6;
  }
  .z-backtop-leave-to {
    opacity: 0;
    scale: 0.6;
  }
  @include reduced-motion {
    .z-backtop-enter-active,
    .z-backtop-leave-active {
      transition: opacity var(--z-duration-fast) linear;
    }
    .z-backtop-enter-from,
    .z-backtop-leave-to {
      translate: none;
      scale: none;
    }
  }
}
</style>