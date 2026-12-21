<template>
  <z-button @click="openMessage">Show Message</z-button>
</template>

<script setup>
import { useMessage } from '@kawayilab/zui'

const message = useMessage()
const openMessage = () => {
  message('This is a message.')
}
</script>
