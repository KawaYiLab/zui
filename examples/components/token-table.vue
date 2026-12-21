<template>
  <z-table :data="rows">
    <z-table-column prop="name" :label="$t('global.token.name')"></z-table-column>
    <z-table-column prop="value" :label="$t('global.token.value')">
      <template #default="{ row }">
        <span v-if="isColor(row.value)" class="token-swatch" :style="{ background: row.value }"></span>{{ row.value }}
      </template>
    </z-table-column>
  </z-table>
</template>

<script setup>
import meta from '../../meta/components.json'

defineOptions({
  name: 'TokenTable'
})

const rows = meta.tokens
const isColor = (v) => /^(#|rgba?\()/.test(v)
</script>

<style>
.token-swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  vertical-align: -1px;
  border: 1px solid #555;
}
</style>
