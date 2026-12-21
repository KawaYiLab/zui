<template>
  <z-collapse plain>
    <z-collapse-item v-for="(item, index) in data" :title="item.title" :name="index">
      <span>{{ item.content }}</span>
    </z-collapse-item>
  </z-collapse>
</template>

<script setup>
import { ref } from 'vue'

const data = ref([{"title":"Video Store Lv.1","content":"Business Performance: Niche Store -- A humble neighborhood video store, quietly trading its path with limited extra income."},{"title":"Video Store Lv.2","content":"Business Performance: Earning Some Glances -- Occasionally, new faces find their way here, ensuring daily earnings that manage to keep the store afloat."},{"title":"Video Store Lv.3","content":"Business Performance: Earing Loyalty -- A number of regular patrons grace your doorstep, and the store consistently stays in the black."},{"title":"Video Store Lv.4","content":"Business Performance: Customer-Approved -- With a loyal clientele, you are often recommended to friends by repeat customers, securing a steady and profitable daily income."},{"title":"Video Store Lv.5","content":"Business Performance: A Local Icon -- You've become a well-regarded unique store in the neighborhood, generating a constant influx of substantial daily earnings."},{"title":"Video Store Lv.6","content":"Business Performance: Trendsetting Store -- The store's reputation has spread widely in the surrounding area, and significant amounts of money flow in every day."}])
</script>
