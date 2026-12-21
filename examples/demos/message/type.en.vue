<template>
  <z-button @click="successMessage">Success Message</z-button>
  <z-button @click="warningMessage">Warning Message</z-button>
  <z-button @click="errorMessage">Error Message</z-button>
</template>

<script setup>
import { useMessage } from '@kawayilab/zui'

const message = useMessage()
const successMessage = () => {
  message.success('Congrats, this is a success message.')
}
const warningMessage = () => {
  message.warning('Warning, this is a warning message.')
}
const errorMessage = () => {
  message.error('Oops, this is a error message.')
}
</script>
