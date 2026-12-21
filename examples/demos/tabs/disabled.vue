<template>
  <z-tabs v-model="value">
    <z-tab-panel label="基础" name="basic">基础</z-tab-panel>
    <z-tab-panel label="技能" name="skills">技能</z-tab-panel>
    <z-tab-panel label="装备" name="gears" disabled>装备</z-tab-panel>
  </z-tabs>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('basic')
</script>
