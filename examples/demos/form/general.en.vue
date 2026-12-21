<template>
  <z-form label-width="120px" style="width: 520px;">
    <z-form-item label="Nickname">
      <z-input v-model="nickname" placeholder="Please Input"></z-input>
    </z-form-item>
    <z-form-item label="Default Zone">
      <z-select v-model="zone" placeholder="Select">
        <z-option value="all" label="All"></z-option>
        <z-option value="water" label="Off-topic"></z-option>
        <z-option value="guide" label="Guides"></z-option>
      </z-select>
    </z-form-item>
    <z-form-item label="Public Profile">
      <z-switch v-model="isPublic"></z-switch>
    </z-form-item>
    <z-form-item label="Notifications">
      <z-radio-group v-model="notify">
        <z-radio value="all">All</z-radio>
        <z-radio value="mention">Mentions only</z-radio>
      </z-radio-group>
    </z-form-item>
  </z-form>
</template>

<script setup>
import { ref } from 'vue'

const nickname = ref('')
const zone = ref('all')
const isPublic = ref(true)
const notify = ref('all')
</script>
