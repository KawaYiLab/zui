<template>
  <div style="padding: 40px; width: 360px">
    <z-input v-model="value" aria-label="搜索" @input="inputs.push($event)"></z-input>
    <output data-testid="value">{{ value }}</output>
    <output data-testid="inputs">{{ inputs.join('|') }}</output>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('')
const inputs = ref([])
</script>
