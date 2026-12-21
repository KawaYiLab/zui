<template>
  <z-button @click="open">Open Confirm</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    type: 'dialog',
    title: 'Leave this page',
    message: 'Unsaved changes will be lost.\nUploaded images stay in your drafts, so you can keep editing later.'
  })
}
</script>
