<template>
  <z-checkbox v-model="checked">Option A</z-checkbox>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(true)
</script>
