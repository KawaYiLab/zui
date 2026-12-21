<template>
  <z-button v-bind="buttonProps" @click="save">保存</z-button>
  <z-textarea v-model="text" :rows="3" @input="onInput"></z-textarea>
  <z-select v-model="city" name="city" @change="onChange">
    <z-option value="sh" label="上海"></z-option>
  </z-select>
  <z-checkbox v-model="agree">同意</z-checkbox>
  <ZInput ref="inputRef" v-model="text" clearable></ZInput>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ZInput, useMessage, useConfirm, type ButtonProps, type InputInstance } from '@kawayilab/zui'

const text = ref('')
const city = ref<string | number | boolean>('sh')
const agree = ref(false)
const inputRef = ref<InputInstance>()
const buttonProps: ButtonProps = { type: 'primary', size: 'small' }
const message = useMessage()
const confirm = useConfirm()

const onInput = (value: string) => value.trim()
const onChange = (value: string | number | boolean) => String(value)
const save = async () => {
  inputRef.value?.focus()
  if (await confirm({ title: '保存', message: '确定保存吗？' })) message('已保存')
}
</script>
