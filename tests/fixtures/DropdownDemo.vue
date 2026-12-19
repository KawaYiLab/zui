<template>
  <div style="padding: 40px">
    <z-dropdown trigger="click" @command="(c) => (last = c)">
      <z-button>More</z-button>
      <template #dropdown>
        <z-dropdown-item command="edit">Edit</z-dropdown-item>
        <z-dropdown-item command="delete" disabled>Delete</z-dropdown-item>
        <z-dropdown-item command="duplicate">Duplicate</z-dropdown-item>
        <z-dropdown-item command="archive">Archive</z-dropdown-item>
      </template>
    </z-dropdown>
    <output data-testid="last">{{ last }}</output>
  </div>
  <div class="clip" style="overflow: hidden; height: 60px; padding: 10px">
    <z-dropdown trigger="click">
      <z-button>Clipped</z-button>
      <template #dropdown>
        <z-dropdown-item command="one">One</z-dropdown-item>
        <z-dropdown-item command="two">Two</z-dropdown-item>
        <z-dropdown-item command="three">Three</z-dropdown-item>
      </template>
    </z-dropdown>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const last = ref('')
</script>
