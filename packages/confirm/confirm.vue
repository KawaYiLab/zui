<template>
  <z-modal
    v-model="visible"
    teleport="body"
    :title="isBand ? undefined : title"
    :fullscreen="isBand"
    :width="width"
    :mask-closable="maskClosable"
    :aria-label="isBand ? bandLabel : undefined"
    :class="['z-confirm', `z-confirm--${isBand ? 'band' : 'dialog'}`, customClass, { 'is-danger': danger }]"
    @close="settle(false)"
    @closed="emit('closed')"
  >
    <div :class="{ 'z-confirm__band': isBand }">
      <div v-if="isBand && title" class="z-confirm__text">{{ title }}</div>
      <div :class="['z-confirm__message', { 'z-confirm__text': isBand && !title, 'z-confirm__detail': isBand && title }]">
        <MessageContent v-if="typeof message === 'function'" />
        <template v-else>{{ message }}</template>
      </div>
      <div v-if="checkbox" class="z-confirm__check">
        <z-checkbox v-model="checked">{{ checkbox }}</z-checkbox>
      </div>
    </div>
    <template #footer>
      <z-button
        v-if="showCancel"
        class="z-modal__cancel"
        :icon="{ error: '#ff4444' }"
        :autofocus="danger || undefined"
        @click="settle(false)"
      >{{ cancelText || defaultCancelText }}</z-button>
      <z-button
        class="z-modal__confirm"
        :icon="{ success: danger ? '#ff4444' : '#00cc0d' }"
        :autofocus="!danger || !showCancel || undefined"
        @click="settle(true)"
      >{{ confirmText || defaultConfirmText }}</z-button>
    </template>
  </z-modal>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, type PropType, type VNodeChild } from 'vue'
import ZModal from '../modal/modal.vue'
import ZButton from '../button/button.vue'
import ZCheckbox from '../checkbox/checkbox.vue'
import type { ConfirmType } from '@src/types'
import { oneOf } from '@src/utils'
import { useZenless } from 'zui/index'
import { zhCn } from 'zui/locale/index'

defineOptions({
  name: 'ZConfirm'
})

const props = defineProps({
  type: {
    type: String as PropType<ConfirmType>,
    default: 'band',
    validator: oneOf(['band', 'dialog'] as const)
  },
  title: String,
  message: {
    type: [String, Function] as PropType<string | (() => VNodeChild)>,
    default: ''
  },
  confirmText: String,
  cancelText: String,
  showCancel: {
    type: Boolean,
    default: true
  },
  danger: Boolean,
  checkbox: String,
  checked: Boolean,
  width: [String, Number],
  customClass: String,
  maskClosable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits<{
  settle: [confirmed: boolean, checked: boolean]
  closed: []
}>()

const zenless = useZenless()
const defaultCancelText = computed(() => zenless?.locale?.data?.modal?.cancel || zhCn.data.modal.cancel)
const defaultConfirmText = computed(() => zenless?.locale?.data?.modal?.confirm || zhCn.data.modal.confirm)

const isBand = computed(() => props.type !== 'dialog')
const bandLabel = computed(() => props.title || (typeof props.message === 'string' ? props.message : undefined))

const MessageContent = () => (typeof props.message === 'function' ? props.message() : props.message)

const checked = ref(props.checked)
const visible = ref(false)
onMounted(() => {
  visible.value = true
})

let settled = false
const settle = (confirmed: boolean) => {
  if (settled) return
  settled = true
  visible.value = false
  emit('settle', confirmed, checked.value)
}

defineExpose({ close: () => settle(false) })
</script>

<style scoped>
@import './confirm.scss';
</style>
