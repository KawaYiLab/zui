<template>
  <z-button @click="open">Open Confirm</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    message: 'Too many requests. Please try again later.',
    showCancel: false
  })
}
</script>
