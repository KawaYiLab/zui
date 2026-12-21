<template>
  <div style="padding: 40px; width: 360px">
    <z-form-item label="城市">
      <z-select v-model="value" placeholder="选择城市" :filterable="filterable" :name="name">
        <z-option value="sh" label="Shanghai"></z-option>
        <z-option value="sz" label="Shenzhen"></z-option>
        <z-option value="bj" label="Beijing"></z-option>
        <z-option value="cd" label="Chengdu" disabled></z-option>
        <z-option value="cq" label="Chongqing"></z-option>
      </z-select>
    </z-form-item>
    <output data-testid="value">{{ value }}</output>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({ filterable: Boolean, name: String })
const value = ref('')
</script>
