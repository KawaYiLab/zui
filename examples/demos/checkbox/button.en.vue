<template>
  <z-checkbox-group v-model="checked">
    <z-checkbox-button value="1">Option A</z-checkbox-button>
    <z-checkbox-button value="2">Option B</z-checkbox-button>
    <z-checkbox-button value="3" disabled>Option C</z-checkbox-button>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['1'])
</script>
