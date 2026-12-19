<template>
  <component :is="Input" ref="inputRef" v-bind="$attrs" type="textarea"></component>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Input from '../input'
import type InputComponent from '../input/input.vue'

defineOptions({
  name: 'ZTextarea',
  inheritAttrs: false
})

const inputRef = ref<InstanceType<typeof InputComponent> | null>(null)
const focus = () => inputRef.value?.focus()
const blur = () => inputRef.value?.blur()
const textarea = computed(() => inputRef.value?.textarea ?? null)
defineExpose({ focus, blur, textarea })
</script>
