<template>
  <z-collapse :model-value="0">
    <z-collapse-item v-for="(item, index) in data" :title="item.title" :name="index" icon="info">
      <template #extra>
        <span>Lv.{{ 10 + index }}</span>
        <z-switch v-model="extraSwitch[index]"></z-switch>
      </template>
      <span>{{ item.content }}</span>
    </z-collapse-item>
  </z-collapse>
</template>

<script setup>
import { ref } from 'vue'

const extraSwitch = ref([false, false, false])
const data = ref([{"title":"额外能力：风暴潮","content":"队伍中存在与自身属性或阵营相同的角色时触发"},{"title":"额外能力：优雅猎群","content":"队伍中存在与自身属性或阵营相同的角色时触发"},{"title":"额外能力：优雅舞会","content":"队伍中存在与自身属性或阵营相同的角色时触发"}])
</script>
