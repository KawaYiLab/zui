<template>
  <z-button @click="openMessage">打开 Message</z-button>
</template>

<script setup>
import { useMessage } from '@kawayilab/zui'

const message = useMessage()
const openMessage = () => {
  message('这是一条消息提示')
}
</script>
