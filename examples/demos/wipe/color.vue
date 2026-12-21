<template>
  <z-button v-for="item in colors" :key="item.value" @click="play(item.value)">
    <span class="wipe-swatch" :style="{ background: item.value }"></span>{{ item.label }}
  </z-button>
</template>

<script setup>
import { useWipe } from '@kawayilab/zui'

const wipe = useWipe()
const colors = [
  { label: '红', value: '#d94a2b' },
  { label: '蓝', value: '#2b7fd9' },
  { label: '绿', value: '#3fae5a' },
  { label: '紫', value: '#8e5bd9' }
]
const play = (color) => wipe({ text: 'SPECIAL EVENT', color })
</script>

<style scoped>
.wipe-swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  vertical-align: middle;
}
</style>
