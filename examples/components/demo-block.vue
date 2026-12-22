<template>
  <div :class="['component-preview', { 'is-dark': dark }]">
    <div class="component-preview-line">
      <component v-if="demo.live" :is="demo.live" ref="live">
        <component :is="demo.component"></component>
      </component>
      <component v-else :is="demo.component"></component>
    </div>
    <source-code collapse :code="source"></source-code>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useLang } from '@/locale'
import { getDemo } from '@/demos'

defineOptions({
  name: 'DemoBlock'
})

const props = defineProps({
  name: String,
  dark: Boolean
})

const lang = useLang()
const demo = computed(() => getDemo(props.name, lang.value))

const live = ref(null)
const source = computed(() => live.value?.toSource?.(demo.value.source) ?? demo.value.source)
</script>
