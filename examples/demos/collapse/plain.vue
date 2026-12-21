<template>
  <z-collapse plain>
    <z-collapse-item v-for="(item, index) in data" :title="item.title" :name="index">
      <span>{{ item.content }}</span>
    </z-collapse-item>
  </z-collapse>
</template>

<script setup>
import { ref } from 'vue'

const data = ref([{"title":"录像店等级 1","content":"经营状况：小众门店 —— 默默无闻的街区录像店，没有多少额外的营业收益。"},{"title":"录像店等级 2","content":"经营状况：引人瞩目 —— 偶尔有新客人被吸引至此，目常收入能覆盖店铺经营成本。"},{"title":"录像店等级 3","content":"经营状况：略有名气 -- 有了不少定期前来的熟客，店铺在维持周转之外还有结余。"},{"title":"录像店等级 4","content":"经营状况：广受追捧 —— 有不少老顾客会将这里推荐给朋友，店铺目常收入稳赚不赔。"},{"title":"录像店等级 5","content":"经营状况：区域扬名 —— 附近有口皆碑的独特店铺，每日经营收入已经相当可观。"},{"title":"录像店等级 6","content":"经营状况：当红店铺 —— 店铺的名号在附近街区甚广，每天都有大量资金进账。"}])
</script>
