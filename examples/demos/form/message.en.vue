<template>
  <z-form label-position="top" style="width: 420px;">
    <z-form-item label="New Password" required hint="At least 8 characters with letters and numbers">
      <z-input v-model="password" type="password" placeholder="Please Input"></z-input>
    </z-form-item>
    <z-form-item
      label="Confirm Password"
      required
      :error="confirm && confirm !== password ? 'The passwords do not match' : ''"
    >
      <z-input v-model="confirm" type="password" placeholder="Please Input"></z-input>
    </z-form-item>
    <z-form-item label="Code">
      <z-input placeholder="Please Input">
        <template #append>
          <z-button>Send</z-button>
        </template>
      </z-input>
    </z-form-item>
  </z-form>
</template>

<script setup>
import { ref } from 'vue'

const password = ref('zenless01')
const confirm = ref('zenless02')
</script>
