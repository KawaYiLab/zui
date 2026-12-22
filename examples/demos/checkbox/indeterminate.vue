<template>
  <div>
    <z-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAll">全选</z-checkbox>
  </div>
  <z-checkbox-group v-model="checked" @change="handleItemCheck">
    <z-checkbox value="1">备选项</z-checkbox>
    <z-checkbox value="2">备选项</z-checkbox>
    <z-checkbox value="3">备选项</z-checkbox>
  </z-checkbox-group>
</template>

<script setup>
import { ref } from 'vue'

const checkAll = ref(false)
const isIndeterminate = ref(true)
const checked = ref(['1', '2'])

const handleCheckAll = (value) => {
  if (value) {
    checked.value = ['1', '2', '3']
  } else {
    checked.value = []
  }
  isIndeterminate.value = false
}

const handleItemCheck = (value) => {
  checked.value = value
  checkAll.value = value.length === 3
  isIndeterminate.value = value.length > 0 && value.length < 3
}
</script>
