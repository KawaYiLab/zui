<template>
  <z-radio-group v-model="value">
    <z-radio-button value="1">Option A</z-radio-button>
    <z-radio-button value="2">Option B</z-radio-button>
    <z-radio-button value="3" disabled>Option C</z-radio-button>
  </z-radio-group>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
