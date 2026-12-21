<template>
  <z-checkbox-group v-model="checked" :min="1" :max="2">
    <z-checkbox value="1">备选项</z-checkbox>
    <z-checkbox value="2">备选项</z-checkbox>
    <z-checkbox value="3">备选项</z-checkbox>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['1', '2'])
</script>
