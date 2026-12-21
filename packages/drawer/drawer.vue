<template>
  <component
    :is="Modal"
    v-bind="{ ...$attrs, ...props }"
    v-model="modelValue"
    mode="drawer"
    @open="emit('open')"
    @close="emit('close')"
    @closed="emit('closed')"
    @cancel="emit('cancel')"
    @confirm="emit('confirm')"
  >
    <template v-if="$slots.title" #title>
      <slot name="title"></slot>
    </template>
    <slot></slot>
    <template v-if="$slots.footer" #footer>
      <slot name="footer"></slot>
    </template>
  </component>
</template>

<script setup lang="ts">
import Modal from '../modal'
import { drawerProps } from '../modal/props'

defineOptions({
  name: 'ZDrawer',
  inheritAttrs: false
})

const props = defineProps(drawerProps)
const modelValue = defineModel<boolean>({ default: false })

const emit = defineEmits<{
  open: []
  close: []
  closed: []
  cancel: []
  confirm: []
}>()
</script>
