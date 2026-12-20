<template>
  <button type="button" class="open" @click="open = true">打开弹窗</button>
  <z-modal v-model="open" title="资料">
    <p>弹窗内容</p>
    <button type="button" class="close" @click="open = false">关闭弹窗</button>
  </z-modal>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>
