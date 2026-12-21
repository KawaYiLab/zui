<template>
  <z-table :data="browsers">
    <z-table-column prop="name" :label="$t('global.browser.name')"></z-table-column>
    <z-table-column prop="version" :label="$t('global.browser.version')"></z-table-column>
  </z-table>
</template>

<script setup>
import { browsers } from '../browsers'

defineOptions({
  name: 'BrowserTable'
})
</script>
