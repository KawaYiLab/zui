<template>
  <z-tabs v-model="value">
    <z-tab-panel label="Base Stats" name="basic">Base Stats</z-tab-panel>
    <z-tab-panel label="Skills" name="skills">Skills</z-tab-panel>
    <z-tab-panel label="Equipment" name="gears" disabled>Equipment</z-tab-panel>
  </z-tabs>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('basic')
</script>
