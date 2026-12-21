<template>
  <z-switch v-model="value"></z-switch>
</template>

<script setup>
import { ref } from 'vue'

const value = ref(true)
</script>
