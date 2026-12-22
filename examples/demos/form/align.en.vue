<template>
  <div>
    <z-radio-group v-model="labelPosition">
      <z-radio-button value="left">Left</z-radio-button>
      <z-radio-button value="right">Right</z-radio-button>
      <z-radio-button value="top">Top</z-radio-button>
    </z-radio-group>
  </div>
  <z-form label-width="120px" :label-position="labelPosition" style="width: 420px;">
    <z-form-item label="Nickname">
      <z-input placeholder="Please Input"></z-input>
    </z-form-item>
    <z-form-item label="Email">
      <z-input type="email" placeholder="Please Input"></z-input>
    </z-form-item>
  </z-form>
</template>

<script setup>
import { ref } from 'vue'

const labelPosition = ref('right')
</script>
