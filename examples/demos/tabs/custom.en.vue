<template>
  <z-tabs v-model="value">
    <z-tab-panel label="Base Stats" name="basic">
      <template #label>
        <span style="margin-right: 5px">Base Stats</span>
        <i class="z-icon-success"></i>
      </template>
      Base Stats
    </z-tab-panel>
    <z-tab-panel label="Skills" name="skills">Skills</z-tab-panel>
    <z-tab-panel label="Equipment" name="gears">Equipment</z-tab-panel>
  </z-tabs>
</template>

<script setup>
import { ref } from 'vue'

const value = ref('basic')
</script>
