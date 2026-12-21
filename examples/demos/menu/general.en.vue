<template>
  <z-menu v-model="value">
    <z-menu-item name="graphics" title="Graphics"></z-menu-item>
    <z-menu-item name="input" title="Input"></z-menu-item>
    <z-menu-item name="sound" title="Audio"></z-menu-item>
    <z-menu-item name="language" title="Language"></z-menu-item>
  </z-menu>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('graphics')
</script>
