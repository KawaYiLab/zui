<template>
  <div style="padding: 40px; width: 420px">
    <z-form-item label="昵称">
      <z-input v-model="nickname" clearable @clear="log.push('clear')" @change="log.push('change:' + $event)"></z-input>
    </z-form-item>
    <z-input v-model="password" type="password" aria-label="密码"></z-input>
    <z-textarea v-model="bio" type="text" rows="4" aria-label="签名" @input="log.push('textarea:' + $event)"></z-textarea>
    <z-checkbox v-model="agree" @change="log.push('agree:' + $event)">同意条款</z-checkbox>
    <z-checkbox-group v-model="tags" @change="log.push('tags:' + $event.join(','))">
      <z-checkbox value="a">甲</z-checkbox>
      <z-checkbox value="b">乙</z-checkbox>
    </z-checkbox-group>
    <output data-testid="nickname">{{ nickname }}</output>
    <output data-testid="bio">{{ bio }}</output>
    <output data-testid="agree">{{ agree }}</output>
    <output data-testid="tags">{{ tags.join(',') }}</output>
    <output data-testid="log">{{ log.join('|') }}</output>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const nickname = ref('邦布')
const password = ref('')
const bio = ref('')
const agree = ref(false)
const tags = ref(['a'])
const log = ref([])
</script>
