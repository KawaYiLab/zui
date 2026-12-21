<template>
  <z-slider v-model="value" show-value></z-slider>
</template>

<script setup>
import { ref } from 'vue'

const value = ref(42)
</script>
