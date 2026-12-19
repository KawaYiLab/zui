<template>
  <button type="button" class="opener" @click="open = true">打开弹窗</button>
  <z-modal v-model="open" title="确认操作" @close="closed++">
    <p>确定要继续吗？</p>
    <input aria-label="备注">
  </z-modal>
  <output data-testid="closed">{{ closed }}</output>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
const closed = ref(0)
</script>
