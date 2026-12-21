<template>
  <ZButton type="primary" @click="message('已保存')">保存</ZButton>
</template>

<script setup>
import { ZButton, useMessage } from '@kawayilab/zui'

const message = useMessage()
</script>
