<template>
  <div
    :class="[
      'z-menu__item',
      {
        'is-bold': zenless.isBold,
        'is-italic': zenless.isItalic,
        'is-active': isActive,
        'is-disabled': disabled
      }
    ]"
    role="button"
    :tabindex="disabled ? -1 : 0"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-current="isActive ? 'true' : undefined"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <i v-if="icon" :class="['z-menu__icon', `z-icon-${icon}`]" aria-hidden="true"></i>
    <span v-if="title" class="z-menu__title">{{ title }}</span>
    <slot v-if="$slots.default"></slot>
  </div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'
import { menuContextKey } from './constants'
import { generateId } from '@src/utils'
import { useZenless } from 'zui/index'

defineOptions({
  name: 'ZMenuItem'
})

const zenless = useZenless()
const props = defineProps({
  name: [String, Number],
  icon: String,
  title: String,
  disabled: Boolean
})

const name = computed(() => props.name ?? generateId())
const menu = inject(menuContextKey)!
const isActive = computed(() => menu.active.value === name.value)

const handleClick = () => {
  if (props.disabled) return
  menu.handleItemClick(name.value)
}
</script>

<style scoped>
@import './menu.scss';
</style>