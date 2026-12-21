<template>
  <z-checkbox-group v-model="checked">
    <z-checkbox-button value="1">备选项</z-checkbox-button>
    <z-checkbox-button value="2">备选项</z-checkbox-button>
    <z-checkbox-button value="3" disabled>备选项</z-checkbox-button>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['1'])
</script>
