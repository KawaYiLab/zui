<template>
  <component
    :is="DropdownItem"
    v-show="visible"
    :disabled="disabled"
    :command="value"
    :active="isSelected"
    :class="[{
      'selected': isSelected
    }]"
  >
    <slot v-if="$slots.default"></slot>
    <span v-else>{{ label }}</span>
  </component>
</template>

<script setup lang="ts">
import { inject, computed, watch, onUnmounted } from 'vue'
import DropdownItem from '../dropdown-item'
import { selectContextKey } from './constants'
import { generateId, isValidValue } from '@src/utils'

defineOptions({
  name: 'ZOption'
})

const props = defineProps({
  label: [String, Number, Boolean],
  value: [String, Number, Boolean],
  disabled: Boolean
})
const value = computed(() => props.value ?? generateId())
const select = inject(selectContextKey)!
const isSelected = computed(() => value.value === select.selected.value)
const visible = computed(() => !select.matchesQuery || select.matchesQuery(props.label ?? value.value))

watch(() => [value.value, props.label] as const, ([key, val], oldValue) => {
  select.options.value[String(key)] = val ?? key
  const oldKey = oldValue?.[0]
  if (isValidValue(oldKey) && oldKey !== key) delete select.options.value[String(oldKey)]
}, {
  immediate: true
})
onUnmounted(() => {
  delete select.options.value[String(value.value)]
})
</script>
