<template>
  <z-button @click="visible = !visible">打开 Modal</z-button>
  <z-modal v-model="visible" title="编辑资料" @cancel="visible = false" @confirm="save">
    <label class="form-row">
      <span>昵称</span>
      <z-input v-model="form.nickname" placeholder="最多 16 个字" maxlength="16"></z-input>
    </label>
    <label class="form-row">
      <span>签名</span>
      <z-textarea v-model="form.signature" placeholder="介绍一下自己" maxlength="60"></z-textarea>
    </label>
  </z-modal>
</template>

<script setup>
import { ref, reactive } from 'vue'

const visible = ref(false)
const form = reactive({ nickname: '', signature: '' })
const save = () => {
  visible.value = false
}
</script>

<style scoped>
.form-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}
.form-row > span {
  font-size: 14px;
  color: #b3b3b3;
}
</style>
