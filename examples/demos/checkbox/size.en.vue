<template>
  <z-checkbox-group v-model="checked">
    <z-checkbox value="1" size="extra">Extra Option</z-checkbox>
    <z-checkbox value="2" size="large">Large Option</z-checkbox>
    <z-checkbox value="3">Default Option</z-checkbox>
    <z-checkbox value="4" size="small">Small Option</z-checkbox>
    <z-checkbox value="5" size="mini">Mini Option</z-checkbox>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checked = ref(['3'])
</script>
