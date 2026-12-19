<template>
  <component :is="Input" ref="inputRef" v-bind="$attrs" type="textarea"></component>
</template>

<script setup>
import { computed, ref } from 'vue'
import Input from '../input'

defineOptions({
  name: 'ZTextarea',
  inheritAttrs: false
})

const inputRef = ref(null)
const focus = () => inputRef.value?.focus()
const blur = () => inputRef.value?.blur()
const textarea = computed(() => inputRef.value?.textarea ?? null)
defineExpose({ focus, blur, textarea })
</script>
