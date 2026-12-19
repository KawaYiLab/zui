<template>
  <button type="button" @click="first = true">打开第一层</button>
  <button type="button" @click="message({ message: '已保存', duration: 0 })">提示</button>
  <z-modal v-model="first" title="第一层" :show-footer="false">
    <button type="button" @click="second = true">打开第二层</button>
  </z-modal>
  <z-modal v-model="second" title="第二层" :show-footer="false">
    <p>第二层的内容</p>
  </z-modal>
</template>

<script setup>
import { ref } from 'vue'
import { useMessage } from 'zui'

const message = useMessage()
const first = ref(false)
const second = ref(false)
</script>
