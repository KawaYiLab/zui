<template>
  <div :class="[
    'z-collapse-item',
    {
      'is-bold': zenless.isBold,
      'z-collapse-item--plain': collapse.plain.value,
      'z-collapse-item--active': isActive,
      'z-collapse-item--disabled': disabled
    }
  ]">
    <div
      :id="`${uid}-header`"
      class="z-collapse-item__header"
      role="button"
      :tabindex="disabled ? -1 : 0"
      :aria-expanded="String(isActive)"
      :aria-controls="`${uid}-content`"
      :aria-disabled="disabled ? 'true' : undefined"
      @click="handleClick"
      @keydown.enter.prevent="handleClick"
      @keydown.space.prevent="handleClick"
    >
      <i v-if="icon" :class="['z-collapse-item__icon', `z-icon-${icon}`]" aria-hidden="true"></i>
      <div class="z-collapse-item__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="$slots.extra" class="z-collapse-item__extra" @click.stop @keydown.stop>
        <slot name="extra"></slot>
      </div>
      <span class="z-collapse-item__fold" aria-hidden="true"><i class="z-collapse-item__arrow"></i></span>
    </div>
    <div
      :id="`${uid}-content`"
      class="z-collapse-item__wrap"
      role="region"
      :aria-labelledby="`${uid}-header`"
    >
      <div class="z-collapse-item__inner">
        <div class="z-collapse-item__content">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { collapseContextKey } from './constants'
import { generateId } from '@src/utils'
import { useZenless } from 'zenless-ui/index'

defineOptions({
  name: 'ZCollapseItem'
})

const zenless = useZenless()
const props = defineProps({
  title: String,
  name: [String, Number],
  disabled: Boolean,
  icon: String
})

const uid = `z-collapse-item-${generateId()}`
const name = computed(() => props.name ?? generateId())
const collapse = inject(collapseContextKey)
const isActive = computed(() => {
  return collapse.activeItems.value.includes(name.value)
})

const handleClick = () => {
  if (!props.disabled) {
    collapse.handleItemClick(name.value)
  }
}
</script>

<style scoped>
@import './collapse.scss';
</style>