<template>
  <z-button @click="visible = !visible">Open Drawer</z-button>
  <z-drawer v-model="visible" title="Title" fullscreen>
    <span>This is a message.</span>
  </z-drawer>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
</script>
