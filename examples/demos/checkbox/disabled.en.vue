<template>
  <z-checkbox v-model="checked1" disabled>Option A</z-checkbox>
  <z-checkbox v-model="checked2" disabled>Option B</z-checkbox>
</template>

<script setup>
import { ref } from 'vue'

const checked1 = ref(true)
const checked2 = ref(false)
</script>
