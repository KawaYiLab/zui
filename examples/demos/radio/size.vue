<template>
  <z-radio v-model="value" value="1" size="extra">超大选项</z-radio>
  <z-radio v-model="value" value="2" size="large">大型选项</z-radio>
  <z-radio v-model="value" value="3">默认选项</z-radio>
  <z-radio v-model="value" value="4" size="small">小型选项</z-radio>
  <z-radio v-model="value" value="5" size="mini">超小选项</z-radio>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('3')
</script>
