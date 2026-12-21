<template>
  <z-button @click="open">Open Confirm</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    title: 'Delete your account?',
    message: 'Your account and all its data will be permanently deleted. This cannot be undone',
    confirmText: 'Delete',
    danger: true
  })
}
</script>
