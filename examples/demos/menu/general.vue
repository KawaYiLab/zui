<template>
  <z-menu v-model="value">
    <z-menu-item name="graphics" title="画面"></z-menu-item>
    <z-menu-item name="input" title="输入"></z-menu-item>
    <z-menu-item name="sound" title="声音"></z-menu-item>
    <z-menu-item name="language" title="语言"></z-menu-item>
  </z-menu>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('graphics')
</script>
