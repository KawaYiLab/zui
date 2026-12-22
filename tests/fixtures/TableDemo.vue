<template>
  <div style="height: 100px"></div>
  <z-table :data="data" :sticky="sticky" :max-height="maxHeight" :border="border">
    <z-table-column prop="name" label="名称"></z-table-column>
    <z-table-column prop="count" label="数量" width="120"></z-table-column>
    <z-table-column label="操作">
      <template #header>
        <span data-testid="header-slot">操作</span>
      </template>
      <template #default="{ row }">
        <z-button size="mini">查看 {{ row.name }}</z-button>
      </template>
    </z-table-column>
  </z-table>
  <div style="height: 1500px"></div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rows: { type: Number, default: 30 },
  sticky: { type: [Boolean, Number, String], default: undefined },
  maxHeight: { type: [Number, String], default: undefined },
  border: { type: Boolean, default: true }
})

const data = computed(() => Array.from({ length: props.rows }, (_, i) => ({ name: `第 ${i + 1} 行`, count: i })))
</script>
