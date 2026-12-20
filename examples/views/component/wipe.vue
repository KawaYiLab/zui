<template>
  <div class="component">
    <div class="component-title">{{ $t('component.wipe.title') }}</div>
    <div class="component-header">{{ $t('component.wipe.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openBasic">{{ $t('component.wipe.play') }}</z-button>
      </div>
      <source-code :code="codes.general" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.wipe.color') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button v-for="item in colors" :key="item.value" @click="openColor(item.value)">
          <span class="wipe-swatch" :style="{ background: item.value }"></span>{{ item.label }}
        </z-button>
      </div>
      <source-code :code="codes.color" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.wipe.covered') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="nextPage">{{ $t('component.wipe.next') }}</z-button>
        <span class="wipe-page">{{ $t('component.wipe.page') }} {{ page }}</span>
      </div>
      <source-code :code="codes.covered" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.wipe.import') }}</div>
    <source-code class="component-codeblock" :code="codes.usage" lang="js"></source-code>
    <div class="component-content" v-html="$t('component.wipe.import-desc')"></div>
    <div class="component-header">Wipe Options</div>
    <attribute-table :data="wipeOptions"></attribute-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWipe } from 'zui'
import { $t } from '@/locale'

const wipe = useWipe()
const page = ref(1)

const colors = computed(() => [
  { label: $t('component.wipe.red'), value: '#d94a2b' },
  { label: $t('component.wipe.blue'), value: '#2b7fd9' },
  { label: $t('component.wipe.green'), value: '#3fae5a' },
  { label: $t('component.wipe.purple'), value: '#8e5bd9' }
])

const openBasic = () => wipe('SPECIAL EVENT')
const openColor = (color) => wipe({ text: 'SPECIAL EVENT', color })
const nextPage = () => wipe({
  text: 'NEXT PAGE',
  onCovered: () => new Promise((resolve) => {
    setTimeout(() => {
      page.value++
      resolve()
    }, 300)
  })
})

const codes = computed(() => ({
  general: `<z-button @click="play">${$t('component.wipe.play')}</z-button>

<script setup>
import { useWipe } from 'zui'

const wipe = useWipe()
const play = () => wipe('SPECIAL EVENT')
<\/script>`,
  color: `wipe({
  text: 'SPECIAL EVENT',
  color: '#d94a2b'
})`,
  covered: `<z-button @click="next">${$t('component.wipe.next')}</z-button>
<span>{{ page }}</span>

<script setup>
import { ref } from 'vue'
import { useWipe } from 'zui'

const wipe = useWipe()
const page = ref(1)
const next = () => wipe({
  text: 'NEXT PAGE',
  onCovered: () => new Promise((resolve) => {
    setTimeout(() => {
      page.value++
      resolve()
    }, 300)
  })
})
<\/script>`,
  usage: `import { useWipe } from 'zui'

const wipe = useWipe()
await wipe({
  text: 'SPECIAL EVENT',
  onCovered: () => router.push('/role')
})`
}))

const wipeOptions = computed(() => [{
  prop: 'text',
  desc: $t('option.wipe.text'),
  type: 'string'
}, {
  prop: 'color',
  desc: $t('option.wipe.color'),
  type: 'string',
  default: '#606060'
}, {
  prop: 'onCovered',
  desc: $t('option.wipe.onCovered'),
  type: '() => unknown'
}])
</script>

<style scoped>
.wipe-swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  vertical-align: middle;
}
.wipe-page {
  margin-left: 16px;
  color: #999;
}
</style>
