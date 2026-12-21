<template>
  <div :class="['z-menu', 'z-menu--vertical', { 'z-menu--center': align !== 'left' }]">
    <div class="z-menu__prefix" aria-hidden="true">
      <i class="z-menu__arrow"></i>
    </div>
    <z-scrollbar class="z-menu__scrollbar" hide-scroll>
      <div ref="contentRef" class="z-menu__content" @keydown="onKeydown">
        <slot></slot>
      </div>
    </z-scrollbar>
    <div class="z-menu__suffix" aria-hidden="true">
      <i class="z-menu__arrow"></i>
    </div>
  </div>
</template>

<script setup lang="ts">
import ZScrollbar from '../scrollbar/scrollbar.vue'
import { ref, provide } from 'vue'
import { menuContextKey } from './constants'

defineOptions({
  name: 'ZMenu'
})

defineProps({
  align: {
    type: String,
    default: 'center'
  }
})
const modelValue = defineModel<string | number>()
const emit = defineEmits<{
  change: [name: string | number]
}>()

const handleItemClick = (name: string | number) => {
  if (modelValue.value === name) return
  modelValue.value = name
  emit('change', name)
}

const contentRef = ref<HTMLElement | null>(null)
const onKeydown = (event: KeyboardEvent) => {
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
  if (!keys.includes(event.key)) return
  const content = contentRef.value
  if (!content) return
  const items = Array.from(content.querySelectorAll<HTMLElement>('.z-menu__item:not(.is-disabled)'))
  if (!items.length) return
  event.preventDefault()
  const current = items.indexOf(document.activeElement as HTMLElement)
  let index: number
  if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = items.length - 1
  else if (event.key === 'ArrowDown') index = current < 0 ? 0 : Math.min(current + 1, items.length - 1)
  else index = current < 0 ? items.length - 1 : Math.max(current - 1, 0)
  items[index]?.focus()
}

provide(menuContextKey, {
  active: modelValue,
  handleItemClick
})
</script>

<style>
@import './menu.scss';
</style>