<template>
  <z-collapse v-model="value" accordion>
    <z-collapse-item v-for="(item, index) in data" :title="item.title" :name="index">
      <span>{{ item.content }}</span>
    </z-collapse-item>
  </z-collapse>
</template>

<script setup>
import { ref } from 'vue'

const value = ref(0)
const data = ref([{"title":"Additional Ability: Rising Storm","content":"When another character in your squad shares the same Attribute of Faction"},{"title":"Additional Ability: Elegant Predator","content":"When another character in your squad shares the same Attribute of Faction"},{"title":"Additional Ability: Banquet of Perfection","content":"When another character in your squad shares the same Attribute of Faction"}])
</script>
