<template>
  <div>
    <z-radio-group v-model="labelPosition">
      <z-radio-button value="left">左对齐</z-radio-button>
      <z-radio-button value="right">右对齐</z-radio-button>
      <z-radio-button value="top">顶部</z-radio-button>
    </z-radio-group>
  </div>
  <z-form label-width="120px" :label-position="labelPosition" style="width: 420px;">
    <z-form-item label="昵称">
      <z-input placeholder="请输入"></z-input>
    </z-form-item>
    <z-form-item label="邮箱">
      <z-input type="email" placeholder="请输入"></z-input>
    </z-form-item>
  </z-form>
</template>

<script setup>
import { ref } from 'vue'

const labelPosition = ref('right')
</script>
