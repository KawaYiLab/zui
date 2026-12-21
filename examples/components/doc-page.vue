<template>
  <div :class="['component', `doc-page--${page}`]">
    <template v-for="(block, index) in blocks" :key="index">
      <div v-if="block.type === 'title'" class="component-title">{{ $t(block.key) }}</div>
      <div v-else-if="block.type === 'header'" class="component-header">{{ $t(block.key) }}</div>
      <div v-else-if="block.type === 'content'" class="component-content" v-html="$t(block.key)"></div>
      <demo-block v-else-if="block.type === 'demo'" :name="block.name" :dark="block.dark"></demo-block>
      <source-code
        v-else-if="block.type === 'code'"
        class="component-codeblock"
        :code="getSnippet(block.name, lang)"
        :lang="block.lang"
      ></source-code>
      <api-tables v-else-if="block.type === 'api'" :name="block.name"></api-tables>
      <component v-else-if="block.type === 'custom'" :is="customs[block.component]"></component>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLang } from '@/locale'
import { getSnippet } from '@/demos'
import { pages } from '@/pages'
import DemoBlock from './demo-block.vue'
import ApiTables from './api-tables.vue'
import BrowserTable from './browser-table.vue'
import IconGallery from './icon-gallery.vue'
import TokenTable from './token-table.vue'

defineOptions({
  name: 'DocPage'
})

const props = defineProps({
  page: String
})

const customs = {
  'browser-table': BrowserTable,
  'icon-gallery': IconGallery,
  'token-table': TokenTable
}

const lang = useLang()
const blocks = computed(() => pages[props.page] ?? [])
</script>
