<template>
  <z-button @click="open">打开确认框</z-button>
</template>

<script setup>
import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const open = () => {
  confirm({
    type: 'dialog',
    title: '离开当前页面',
    message: '尚未保存的内容将会丢失。\n已上传的图片会保留在草稿箱，可以稍后继续编辑。'
  })
}
</script>
