<template>
  <div class="component">
    <div class="component-title">{{ $t('component.marquee.title') }}</div>
    <div class="component-header">{{ $t('component.marquee.usage') }}</div>
    <div class="component-preview is-dark">
      <div class="component-preview-line">
        <div class="marquee-demo">
          <z-marquee :paused="paused"></z-marquee>
        </div>
      </div>
      <div class="component-preview-line">
        <z-switch v-model="paused"></z-switch>
        <span class="marquee-demo__label">{{ $t('component.marquee.pause') }}</span>
      </div>
      <source-code :code="codes.general" collapse></source-code>
    </div>
    <div class="component-header">Marquee Attributes</div>
    <attribute-table :data="marqueeAttributes"></attribute-table>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { $t } from '@/locale'

const paused = ref(false)
const codes = computed(() => ({
  general: `<div style="position: relative; aspect-ratio: 16 / 9">
  <z-marquee :paused="paused" />
</div>

<z-marquee fixed />`
}))
const marqueeAttributes = computed(() => [{
  prop: 'fixed',
  desc: $t('attribute.marquee.fixed'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'paused',
  desc: $t('attribute.marquee.paused'),
  type: 'boolean',
  default: 'false'
}])
</script>

<style scoped>
.marquee-demo {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 12px;
  overflow: hidden;
}
.marquee-demo__label {
  margin-left: 10px;
}
</style>
