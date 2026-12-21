<template>
  <button type="button" class="opener" @click="open = true">打开弹窗</button>
  <z-modal v-model="open" title="编辑资料" v-bind="$attrs" @cancel="log.push('cancel')" @confirm="log.push('confirm')" @close="log.push('close')">
    <p>正文</p>
  </z-modal>
  <output data-testid="log">{{ log.join('|') }}</output>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({ inheritAttrs: false })
const open = ref(false)
const log = ref([])
</script>
