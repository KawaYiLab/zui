<template>
  <z-button @click="open">打开确认框</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = async () => {
  const ok = await confirm({
    title: '是否离开当前页面？',
    message: '尚未保存的内容将会丢失'
  })
  if (!ok) return
}
</script>
