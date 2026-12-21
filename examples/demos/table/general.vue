<template>
  <z-table :data="data">
    <z-table-column prop="type" label="信号类型"></z-table-column>
    <z-table-column prop="name" label="信号列表">
      <template #default="scoped">
        <span :style="{
          color: scoped.row.color
        }">{{ scoped.row.name }}</span>
      </template>
    </z-table-column>
    <z-table-column prop="from" label="频段类型"></z-table-column>
    <z-table-column prop="date" label="调频时间"></z-table-column>
  </z-table>
</template>

<script setup>
import { ref } from 'vue'

const data = ref([{"type":"代理人","name":"艾莲","color":"#ffb500","from":"独家频段","date":"2024-07-09 20:13:29"},{"type":"代理人","name":"妮可","color":"#e900ff","from":"独家频段","date":"2024-07-09 20:13:29"},{"type":"音擎","name":"「月相」-晦","from":"独家频段","date":"2024-07-09 20:13:29"},{"type":"音擎","name":"「电磁暴」-叁式","from":"独家频段","date":"2024-07-09 20:13:29"},{"type":"音擎","name":"「湍流」-斧型","from":"独家频段","date":"2024-07-09 20:13:29"}])
</script>
