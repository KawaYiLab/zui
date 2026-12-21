<template>
  <z-radio-group v-model="value">
    <z-radio value="1">备选项</z-radio>
    <z-radio value="2">备选项</z-radio>
    <z-radio value="3">备选项</z-radio>
  </z-radio-group>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
