<template>
  <div style="padding: 40px">
    <z-button v-bind="$attrs" @click="clicks++">保存</z-button>
    <z-button circle icon="search" aria-label="搜索"></z-button>
    <output data-testid="clicks">{{ clicks }}</output>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({ inheritAttrs: false })
const clicks = ref(0)
</script>
