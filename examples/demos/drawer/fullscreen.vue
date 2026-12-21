<template>
  <z-button @click="visible = !visible">打开 Drawer</z-button>
  <z-drawer v-model="visible" title="提示" fullscreen>
    <span>这是一段信息</span>
  </z-drawer>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
</script>
