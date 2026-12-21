<template>
  <z-button @click="successMessage">成功 Message</z-button>
  <z-button @click="warningMessage">警告 Message</z-button>
  <z-button @click="errorMessage">错误 Message</z-button>
</template>

<script setup>
import { useMessage } from '@kawayilab/zui'

const message = useMessage()
const successMessage = () => {
  message.success('恭喜，这是一条成功消息')
}
const warningMessage = () => {
  message.warning('提示，这是一条警告消息')
}
const errorMessage = () => {
  message.error('抱歉，这是一条错误消息')
}
</script>
