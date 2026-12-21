<template>
  <z-button @click="open">打开确认框</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    message: '当前操作请求过于频繁，请稍后再试',
    showCancel: false
  })
}
</script>
