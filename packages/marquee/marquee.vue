<template>
  <div
    :class="['z-marquee', { 'is-fixed': fixed, 'is-paused': paused }]"
    aria-hidden="true"
  >
    <div class="z-marquee__bands">
      <div class="z-marquee__band z-marquee__band--big-top"></div>
      <div class="z-marquee__band z-marquee__band--small"></div>
      <div class="z-marquee__band z-marquee__band--big-bottom"></div>
    </div>
    <div class="z-marquee__lines"></div>
    <div class="z-marquee__vignette"></div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'ZMarquee'
})

defineProps({
  fixed: Boolean,
  paused: Boolean
})
</script>

<style scoped>
@import './marquee.scss';
</style>
