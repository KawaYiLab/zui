<template>
  <div :class="['z-tabs', {
    [`at-${placement}`]: placement
  }]">
    <div ref="headerRef" class="z-tabs__header" role="tablist" @keydown="onKeydown">
      <div
        v-for="item in panels"
        :id="`${uid}-tab-${item.name}`"
        :key="item.name"
        :class="['z-tabs__item', {
          'is-bold': zenless.isBold,
          'is-italic': zenless.isItalic,
          'is-active': modelValue === item.name,
          'is-disabled': item.props.disabled
        }]"
        role="tab"
        :tabindex="tabStop === item.name ? 0 : -1"
        :aria-selected="modelValue === item.name"
        :aria-disabled="item.props.disabled ? 'true' : undefined"
        :aria-controls="`${uid}-panel-${item.name}`"
        @click="handleItemClick(item)"
      >
        <span
          v-if="modelValue === item.name"
          class="z-tabs__leaf"
          aria-hidden="true"
        ><span class="z-tabs__leaf-fill"></span></span>
        <TabItem :content="item.slots.label ? item.slots.label() : item.props.label"></TabItem>
      </div>
    </div>
    <div class="z-tabs__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, provide, computed, nextTick } from 'vue'
import { useZId } from '@src/utils'
import type { PropType } from 'vue'
import { oneOf } from '@src/utils'
import { tabsContextKey, tabsPlacements, type TabsPlacement, type TabPanelEntry, type TabName } from './constants'
import { useZenless } from 'zui/index'
import TabItem from './tab-item'

defineOptions({
  name: 'ZTabs'
})

const zenless = useZenless()
defineProps({
  placement: {
    type: String as PropType<TabsPlacement>,
    validator: oneOf(tabsPlacements)
  }
})
const panels = ref<TabPanelEntry[]>([])
const modelValue = defineModel<TabName>()

const emit = defineEmits<{
  change: [name: TabName]
}>()
const uid = useZId('z-tabs')
const headerRef = ref<HTMLElement | null>(null)

const handleItemClick = (panel: TabPanelEntry) => {
  if (panel.props.disabled) return
  if (modelValue.value === panel.name) return
  modelValue.value = panel.name
  emit('change', panel.name)
}

const tabStop = computed(() => {
  const enabled = panels.value.filter((item) => !item.props.disabled)
  const active = enabled.find((item) => item.name === modelValue.value)
  return (active || enabled[0])?.name
})

const onKeydown = (event: KeyboardEvent) => {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(event.key)) return
  const enabled = panels.value.filter((item) => !item.props.disabled)
  if (!enabled.length) return
  event.preventDefault()
  const current = enabled.findIndex((item) => item.name === modelValue.value)
  let index: number
  if (event.key === 'Home') index = 0
  else if (event.key === 'End') index = enabled.length - 1
  else if (event.key === 'ArrowRight') index = (current + 1) % enabled.length
  else index = (current - 1 + enabled.length) % enabled.length
  const target = enabled[index]
  if (target) handleItemClick(target)
  nextTick(() => {
    headerRef.value?.querySelector<HTMLElement>('.z-tabs__item[tabindex="0"]')?.focus()
  })
}
const byDocumentOrder = (a: TabPanelEntry, b: TabPanelEntry) => {
  const ea = a.getEl()
  const eb = b.getEl()
  if (!ea || !eb || ea === eb) return 0
  return ea.compareDocumentPosition(eb) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
}
const addPanelItem = (panel: TabPanelEntry) => {
  panels.value = [...panels.value.filter((item) => item.uid !== panel.uid), panel].sort(byDocumentOrder)
}
const removePanelItem = (panel: TabPanelEntry) => {
  const index = panels.value.findIndex((item) => item.uid === panel.uid)
  if (index > -1) panels.value.splice(index, 1)
}

provide(tabsContextKey, {
  uid,
  active: modelValue,
  panels,
  addPanelItem,
  removePanelItem,
  handleItemClick
})
</script>

<style>
@import './tabs.scss';
</style>