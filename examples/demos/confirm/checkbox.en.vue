<template>
  <z-button @click="open">Open Confirm</z-button>
  <span style="margin-left: 16px; color: #999;">{{ result }}</span>
</template>

<script setup>
import { ref } from 'vue'
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const result = ref('')
const open = async () => {
  let checked = false
  const ok = await confirm({
    type: 'dialog',
    title: 'Squad reminder',
    message: 'Your squad has open slots. Consider filling them before deploying.',
    checkbox: "Don't show again",
    onCheck: (value) => { checked = value }
  })
  result.value = `ok: ${ok}, checked: ${checked}`
}
</script>
