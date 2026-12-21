<template>
  <z-slider v-model="value" tooltip disabled></z-slider>
</template>

<script setup>
import { ref } from 'vue'

const value = ref(42)
</script>
