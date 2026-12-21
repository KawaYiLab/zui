<template>
  <z-button @click="play">Play Wipe</z-button>
</template>

<script setup>
import { useWipe } from '@kawayilab/zui'

const wipe = useWipe()
const play = () => wipe('SPECIAL EVENT')
</script>
