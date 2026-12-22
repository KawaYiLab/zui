<template>
  <span>Checkout the bottom-right button of the screen</span>
  <z-backtop :target="scrollTarget" :visible-height="0"></z-backtop>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scrollTarget = ref()
onMounted(() => {
  scrollTarget.value = document.body
})
</script>
