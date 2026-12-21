<template>
  <z-button @click="visible = !visible">Open Modal</z-button>
  <z-modal v-model="visible" title="Title" fullscreen>
    <span>This is a message.</span>
  </z-modal>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
</script>
