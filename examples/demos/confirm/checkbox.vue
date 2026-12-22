<template>
  <z-button @click="open">打开确认框</z-button>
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
    title: '编队提醒',
    message: '当前编队还有空位，建议补满后再出战。',
    checkbox: '不再提醒',
    onCheck: (value) => { checked = value }
  })
  result.value = `ok: ${ok}, checked: ${checked}`
}
</script>
