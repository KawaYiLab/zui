<template>
  <div class="marquee-demo">
    <z-marquee :paused="paused" />
  </div>
  <z-switch v-model="paused" />
  <span class="marquee-label">Pause</span>
</template>

<script setup>
import { ref } from 'vue'

const paused = ref(false)
</script>

<style scoped>
.marquee-demo {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-bottom: 10px;
  border-radius: 12px;
  overflow: hidden;
}
.marquee-label {
  margin-left: 10px;
}
</style>
