<template>
  <z-form label-position="top" style="width: 420px;">
    <z-form-item label="新密码" required hint="至少 8 位，包含字母和数字">
      <z-input v-model="password" type="password" placeholder="请输入"></z-input>
    </z-form-item>
    <z-form-item
      label="确认密码"
      required
      :error="confirm && confirm !== password ? '两次输入的密码不一致' : ''"
    >
      <z-input v-model="confirm" type="password" placeholder="请输入"></z-input>
    </z-form-item>
    <z-form-item label="验证码">
      <z-input placeholder="请输入">
        <template #append>
          <z-button>发送</z-button>
        </template>
      </z-input>
    </z-form-item>
  </z-form>
</template>

<script setup>
import { ref } from 'vue'

const password = ref('zenless01')
const confirm = ref('zenless02')
</script>
