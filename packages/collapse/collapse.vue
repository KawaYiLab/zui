<template>
  <div class="z-collapse">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, ref, toRef, watchEffect } from 'vue'
import { collapseContextKey, type CollapseName } from './constants'

defineOptions({
  name: 'ZCollapse'
})

const props = defineProps({
  accordion: Boolean,
  plain: Boolean
})
const modelValue = defineModel<CollapseName | CollapseName[] | null>()
const emit = defineEmits<{
  change: [activeNames: CollapseName[]]
}>()

const activeItems = ref<CollapseName[]>([])

watchEffect(() => {
  const { value } = modelValue
  if (value instanceof Array) {
    activeItems.value = [...value]
  } else if (typeof value === 'string' || typeof value === 'number') {
    activeItems.value = [value]
  } else {
    activeItems.value = []
  }
})

const handleItemClick = (name: CollapseName) => {
  let items = [...activeItems.value]
  const index = items.indexOf(name)
  if (index > -1) {
    items.splice(index, 1)
  } else {
    if (props.accordion) {
      items = [name]
    } else {
      items.push(name)
    }
  }
  activeItems.value = items
  const current = modelValue.value
  modelValue.value = current instanceof Array || !props.accordion ? items : (items[0] ?? null)
  emit('change', items)
}

provide(collapseContextKey, {
  plain: toRef(props, 'plain'),
  activeItems,
  handleItemClick
})
</script>

<style>
@import './collapse.scss';
</style>