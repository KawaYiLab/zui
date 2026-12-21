<template>
  <z-switch v-model="value1" disabled></z-switch>
  <z-switch v-model="value2" disabled></z-switch>
</template>

<script setup>
import { ref } from 'vue'

const value1 = ref(true)
const value2 = ref(false)
</script>
