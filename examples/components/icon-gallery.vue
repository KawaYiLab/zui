<template>
  <div class="component-preview">
    <div class="component-preview-line">
      <div v-for="name in icons" :key="name" class="icon-wrap">
        <i :class="`z-icon-${name}`"></i>
        <span>z-icon-{{ name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import meta from '../../meta/components.json'

defineOptions({
  name: 'IconGallery'
})

const icons = meta.icons
</script>
