<template>
  <z-button @click="next">Next Page</z-button>
  <span style="margin-left: 16px; color: #999;">Page {{ page }}</span>
</template>

<script setup>
import { ref } from 'vue'
import { useWipe } from '@kawayilab/zui'

const wipe = useWipe()
const page = ref(1)
const next = () => wipe({
  text: 'NEXT PAGE',
  onCovered: () => new Promise((resolve) => {
    setTimeout(() => {
      page.value++
      resolve()
    }, 300)
  })
})
</script>
