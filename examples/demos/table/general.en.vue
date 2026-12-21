<template>
  <z-table :data="data">
    <z-table-column prop="type" label="Signal Type"></z-table-column>
    <z-table-column prop="name" label="Signal">
      <template #default="scoped">
        <span :style="{
          color: scoped.row.color
        }">{{ scoped.row.name }}</span>
      </template>
    </z-table-column>
    <z-table-column prop="from" label="Channel Type"></z-table-column>
    <z-table-column prop="date" label="Search Time"></z-table-column>
  </z-table>
</template>

<script setup>
import { ref } from 'vue'

const data = ref([{"type":"Agents","name":"Ellen Joe","color":"#ffb500","from":"Exclusive Channel","date":"2024-07-09 20:13:29"},{"type":"Agents","name":"Nicole Demara","color":"#e900ff","from":"Exclusive Channel","date":"2024-07-09 20:13:29"},{"type":"W-Engines","name":"[Lunar] Decrescent","from":"Exclusive Channel","date":"2024-07-09 20:13:29"},{"type":"W-Engines","name":"[Magnetic Storm] Charlie","from":"Exclusive Channel","date":"2024-07-09 20:13:29"},{"type":"W-Engines","name":"[Vortex] Hatchet","from":"Exclusive Channel","date":"2024-07-09 20:13:29"}])
</script>
