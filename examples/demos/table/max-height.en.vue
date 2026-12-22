<template>
  <z-table :data="data" max-height="300">
    <z-table-column prop="type" label="Signal Type"></z-table-column>
    <z-table-column prop="name" label="Signal"></z-table-column>
    <z-table-column prop="from" label="Channel Type"></z-table-column>
    <z-table-column prop="date" label="Search Time"></z-table-column>
  </z-table>
</template>

<script setup>
const signals = [
  { type: 'Agents', name: 'Ellen Joe', from: 'Exclusive Channel' },
  { type: 'Agents', name: 'Nicole Demara', from: 'Exclusive Channel' },
  { type: 'W-Engines', name: '[Lunar] Decrescent', from: 'W-Engine Channel' },
  { type: 'W-Engines', name: '[Magnetic Storm] Charlie', from: 'W-Engine Channel' },
  { type: 'W-Engines', name: '[Vortex] Hatchet', from: 'Stable Channel' }
]
const data = Array.from({ length: 15 }, (_, i) => ({
  ...signals[i % signals.length],
  date: `2024-07-${String(31 - i).padStart(2, '0')} 20:13:29`
}))
</script>
