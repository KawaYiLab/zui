<template>
  <z-backtop :target="scrollTarget"></z-backtop>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scrollTarget = ref()
onMounted(() => {
  scrollTarget.value = document.body
})
</script>
