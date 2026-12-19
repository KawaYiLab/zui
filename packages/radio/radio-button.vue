<template>
  <component :is="Radio" shape="button">
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import Radio from '../radio'

defineOptions({
  name: 'ZRadioButton'
})
</script>