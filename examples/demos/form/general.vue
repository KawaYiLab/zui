<template>
  <z-form label-width="120px" style="width: 520px;">
    <z-form-item label="昵称">
      <z-input v-model="nickname" placeholder="请输入"></z-input>
    </z-form-item>
    <z-form-item label="默认分区">
      <z-select v-model="zone" placeholder="请选择">
        <z-option value="all" label="全部"></z-option>
        <z-option value="water" label="灌水"></z-option>
        <z-option value="guide" label="攻略"></z-option>
      </z-select>
    </z-form-item>
    <z-form-item label="公开个人主页">
      <z-switch v-model="isPublic"></z-switch>
    </z-form-item>
    <z-form-item label="消息提醒">
      <z-radio-group v-model="notify">
        <z-radio value="all">全部</z-radio>
        <z-radio value="mention">仅 @我</z-radio>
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
