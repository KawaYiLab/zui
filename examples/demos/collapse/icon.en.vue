<template>
  <z-collapse :model-value="0">
    <z-collapse-item v-for="(item, index) in data" :title="item.title" :name="index" icon="info">
      <template #extra>
        <span>Lv.{{ 10 + index }}</span>
        <z-switch v-model="extraSwitch[index]"></z-switch>
      </template>
      <span>{{ item.content }}</span>
    </z-collapse-item>
  </z-collapse>
</template>

<script setup>
import { ref } from 'vue'

const extraSwitch = ref([false, false, false])
const data = ref([{"title":"Additional Ability: Rising Storm","content":"When another character in your squad shares the same Attribute of Faction"},{"title":"Additional Ability: Elegant Predator","content":"When another character in your squad shares the same Attribute of Faction"},{"title":"Additional Ability: Banquet of Perfection","content":"When another character in your squad shares the same Attribute of Faction"}])
</script>
