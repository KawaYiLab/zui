<template>
  <z-button @click="visible = !visible">打开 Modal</z-button>
  <z-modal v-model="visible" title="提示" fullscreen>
    <span>这是一段信息</span>
  </z-modal>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
</script>
