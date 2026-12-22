<template>
  <z-drawer v-model="open" title="筛选" v-bind="$attrs">
    <p>正文</p>
  </z-drawer>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({ inheritAttrs: false })
const open = ref(true)
</script>
