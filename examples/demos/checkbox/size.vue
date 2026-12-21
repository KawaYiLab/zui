<template>
  <z-checkbox-group v-model="checked">
    <z-checkbox value="1" size="extra">超大选项</z-checkbox>
    <z-checkbox value="2" size="large">大型选项</z-checkbox>
    <z-checkbox value="3">默认选项</z-checkbox>
    <z-checkbox value="4" size="small">小型选项</z-checkbox>
    <z-checkbox value="5" size="mini">超小选项</z-checkbox>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['3'])
</script>
