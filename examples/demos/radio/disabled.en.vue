<template>
  <z-radio v-model="value" value="1" disabled>Option A</z-radio>
  <z-radio v-model="value" value="2" disabled>Option B</z-radio>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
