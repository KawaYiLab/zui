<template>
  <z-table :data="data" max-height="300">
    <z-table-column prop="type" label="信号类型"></z-table-column>
    <z-table-column prop="name" label="信号列表"></z-table-column>
    <z-table-column prop="from" label="频段类型"></z-table-column>
    <z-table-column prop="date" label="调频时间"></z-table-column>
  </z-table>
</template>

<script setup>
const signals = [
  { type: '代理人', name: '艾莲', from: '独家频段' },
  { type: '代理人', name: '妮可', from: '独家频段' },
  { type: '音擎', name: '「月相」-晦', from: '音擎频段' },
  { type: '音擎', name: '「电磁暴」-叁式', from: '音擎频段' },
  { type: '音擎', name: '「湍流」-斧型', from: '常驻频段' }
]
const data = Array.from({ length: 15 }, (_, i) => ({
  ...signals[i % signals.length],
  date: `2024-07-${String(31 - i).padStart(2, '0')} 20:13:29`
}))
</script>
