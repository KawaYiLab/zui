<template>
  <z-radio-group v-model="value">
    <z-radio value="1">Option A</z-radio>
    <z-radio value="2">Option B</z-radio>
    <z-radio value="3">Option C</z-radio>
  </z-radio-group>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
