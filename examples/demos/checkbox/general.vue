<template>
  <z-checkbox v-model="checked">备选项</z-checkbox>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(true)
</script>
