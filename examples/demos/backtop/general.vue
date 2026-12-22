<template>
  <span>查看屏幕最右下角按钮</span>
  <z-backtop :target="scrollTarget" :visible-height="0"></z-backtop>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scrollTarget = ref()
onMounted(() => {
  scrollTarget.value = document.body
})
</script>
