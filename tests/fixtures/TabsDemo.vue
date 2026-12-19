<template>
  <z-tabs v-model="tab">
    <z-tab-panel name="info" label="资料">资料内容</z-tab-panel>
    <z-tab-panel name="posts" label="帖子">帖子内容</z-tab-panel>
    <z-tab-panel name="locked" label="已锁定" disabled>锁定内容</z-tab-panel>
    <z-tab-panel name="likes" label="点赞">点赞内容</z-tab-panel>
  </z-tabs>
  <output data-testid="tab">{{ tab }}</output>
</template>

<script setup>
import { ref } from 'vue'

const tab = ref('info')
</script>
