<template>
  <z-checkbox-group v-model="checked">
    <z-checkbox value="1">Option A</z-checkbox>
    <z-checkbox value="2">Option B</z-checkbox>
    <z-checkbox value="3">Option C</z-checkbox>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['1'])
</script>
