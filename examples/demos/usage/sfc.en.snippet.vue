<template>
  <ZButton type="primary" @click="message('Saved')">Save</ZButton>
</template>

<script setup>
import { ZButton, useMessage } from '@kawayilab/zui'

const message = useMessage()
</script>
