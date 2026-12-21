<template>
  <z-button @click="open">打开确认框</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    title: '确认注销账号？',
    message: '注销后账号及所有数据将被永久删除，无法恢复',
    confirmText: '确认注销',
    danger: true
  })
}
</script>
