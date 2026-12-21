<template>
  <z-radio-group v-model="value">
    <z-radio-button value="1">备选项</z-radio-button>
    <z-radio-button value="2">备选项</z-radio-button>
    <z-radio-button value="3" disabled>备选项</z-radio-button>
  </z-radio-group>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
