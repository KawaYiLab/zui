<template>
  <div
    v-if="!lazy || loaded"
    v-show="isActive"
    :id="`${tabs.uid}-panel-${name}`"
    class="z-tab-panel"
    role="tabpanel"
    :aria-labelledby="`${tabs.uid}-tab-${name}`"
    tabindex="0"
  >
    <slot></slot>
  </div>
</template>

<script setup>
import { ref, inject, computed, onUnmounted, reactive, useSlots, onMounted, watch, getCurrentInstance } from 'vue'
import { tabsContextKey } from './constants'
import { generateId } from '@src/utils'

defineOptions({
  name: 'ZTabPanel'
})

const slots = useSlots()
const props = defineProps({
  label: String,
  name: [String, Number],
  disabled: Boolean,
  lazy: Boolean
})
const tabs = inject(tabsContextKey)
const name = computed(() => props.name ?? generateId())
const isActive = computed(() => {
  return tabs.active.value === name.value
})
const loaded = ref(isActive.value)
watch(isActive, (value) => {
  if (value) loaded.value = true
})
const instance = getCurrentInstance()
const panel = reactive({
  uid: instance.uid,
  getEl: () => instance.vnode.el,
  slots,
  props,
  name,
  active: isActive
})

onMounted(() => {
  tabs.addPanelItem(panel)
})

onUnmounted(() => {
  tabs.removePanelItem(panel)
})
</script>

<style scoped>
@import './tabs.scss';
</style>