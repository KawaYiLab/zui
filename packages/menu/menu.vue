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

<script setup>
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
const modelValue = defineModel({
  type: [String, Number]
})
const emit = defineEmits(['change'])

const handleItemClick = (name) => {
  if (modelValue.value === name) return
  modelValue.value = name
  emit('change', name)
}

const contentRef = ref(null)
const onKeydown = (event) => {
  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
  if (!keys.includes(event.key)) return
  const content = contentRef.value
  if (!content) return
  const items = Array.from(content.querySelectorAll('.z-menu__item:not(.is-disabled)'))
  if (!items.length) return
  event.preventDefault()
  const current = items.indexOf(document.activeElement)
  let index
  if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = items.length - 1
  else if (event.key === 'ArrowDown') index = current < 0 ? 0 : Math.min(current + 1, items.length - 1)
  else index = current < 0 ? items.length - 1 : Math.max(current - 1, 0)
  items[index].focus()
}

provide(menuContextKey, {
  active: modelValue,
  handleItemClick
})
</script>

<style scoped>
@import './menu.scss';
</style>