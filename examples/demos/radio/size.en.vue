<template>
  <z-radio v-model="value" value="1" size="extra">Extra Option</z-radio>
  <z-radio v-model="value" value="2" size="large">Large Option</z-radio>
  <z-radio v-model="value" value="3">Default Option</z-radio>
  <z-radio v-model="value" value="4" size="small">Small Option</z-radio>
  <z-radio v-model="value" value="5" size="mini">Mini Option</z-radio>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('3')
</script>
