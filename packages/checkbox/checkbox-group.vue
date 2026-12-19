<template>
  <component :is="RadioGroup" mode="checkbox">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import RadioGroup from '../radio-group'

defineOptions({
  name: 'ZCheckboxGroup'
})
</script>