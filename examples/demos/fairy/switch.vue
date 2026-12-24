<template>
  <z-radio-group v-model="state">
    <z-radio-button value="normal">normal</z-radio-button>
    <z-radio-button value="thinking">thinking</z-radio-button>
    <z-radio-button value="comforting">comforting</z-radio-button>
  </z-radio-group>
  <div>
    <z-fairy :state="state"></z-fairy>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const state = ref('normal')
</script>

<style scoped>
.z-fairy {
  margin: 40px;
}
</style>
