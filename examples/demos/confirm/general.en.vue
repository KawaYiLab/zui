<template>
  <z-button @click="open">Open Confirm</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = async () => {
  const ok = await confirm({
    title: 'Leave this page?',
    message: 'Unsaved changes will be lost'
  })
  if (!ok) return
}
</script>
