<template>
  <z-radio v-model="value" value="1">备选项</z-radio>
  <z-radio v-model="value" value="2">备选项</z-radio>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('1')
</script>
