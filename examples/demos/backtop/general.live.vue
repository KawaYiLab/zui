<template>
  <span>{{ $t('component.backtop.usage-desc') }}</span>
  <z-backtop :target="scrollTarget" :visible-height="0"></z-backtop>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const scrollTarget = ref()
onMounted(() => {
  scrollTarget.value = document.querySelector('.container>.container-wrap>.z-scrollbar__wrap')
})
</script>
