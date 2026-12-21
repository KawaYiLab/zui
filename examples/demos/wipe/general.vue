<template>
  <z-button @click="play">播放转场</z-button>
</template>

<script setup>
import { useWipe } from '@kawayilab/zui'

const wipe = useWipe()
const play = () => wipe('SPECIAL EVENT')
</script>
