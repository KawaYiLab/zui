<template>
  <z-tabs v-model="value">
    <z-tab-panel label="基础" name="basic">
      <template #label>
        <span style="margin-right: 5px">技能</span>
        <i class="z-icon-success"></i>
      </template>
      基础
    </z-tab-panel>
    <z-tab-panel label="技能" name="skills">技能</z-tab-panel>
    <z-tab-panel label="装备" name="gears">装备</z-tab-panel>
  </z-tabs>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('basic')
</script>
