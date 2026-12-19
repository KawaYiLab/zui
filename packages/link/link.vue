<template>
  <a
    :class="[
      'z-link',
      {
        'is-bold': zenless.isBold,
        'z-link--default': !type,
        [`z-link--${type}`]: type,
        'z-link--underline': underline,
        'z-link--disabled': disabled,
        'z-link--highlight': highlight
      }
    ]"
    :href="disabled ? undefined : href"
    :role="href ? undefined : 'button'"
    :tabindex="disabled ? -1 : (href ? undefined : 0)"
    :aria-disabled="disabled ? 'true' : undefined"
    @click="clickLinkHandler"
    @keydown.enter="!href && clickLinkHandler($event)"
    @keydown.space.prevent="!href && clickLinkHandler($event)"
  >
    <slot></slot>
  </a>
</template>

<script setup lang="ts">
import { useZenless } from 'zui/index'

defineOptions({
  name: 'ZLink'
})

const zenless = useZenless()
const props = defineProps({
  type: {
    type: String,
    default: 'default'
  },
  highlight: Boolean,
  underline: Boolean,
  disabled: Boolean,
  href: String,
  icon: String
})

const emit = defineEmits<{ click: [evt: MouseEvent | KeyboardEvent] }>()
const clickLinkHandler = (e: MouseEvent | KeyboardEvent) => {
  if (!props.disabled && !props.href) {
    emit('click', e)
  }
}
</script>

<style scoped>
@import './link.scss';
</style>