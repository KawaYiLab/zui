<template>
  <z-button @click="visible = !visible">Open Modal</z-button>
  <z-modal v-model="visible" title="Edit profile" @cancel="visible = false" @confirm="save">
    <label>
      <span>Nickname</span>
      <z-input v-model="form.nickname" placeholder="Up to 16 characters" maxlength="16"></z-input>
    </label>
    <label>
      <span>Bio</span>
      <z-textarea v-model="form.signature" placeholder="Tell us about yourself" maxlength="60"></z-textarea>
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
