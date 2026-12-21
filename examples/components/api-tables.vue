<template>
  <template v-if="api.attributes">
    <template v-if="api.attributes.length">
      <div class="component-header">{{ api.title }} Attributes</div>
      <attribute-table :data="rows(api.attributes)"></attribute-table>
    </template>
    <template v-if="api.slots.length">
      <div class="component-header">{{ api.title }} Slots</div>
      <slot-table :data="api.slots"></slot-table>
    </template>
    <template v-if="api.events.length">
      <div class="component-header">{{ api.title }} Events</div>
      <event-table :data="api.events"></event-table>
    </template>
    <template v-if="api.methods.length">
      <div class="component-header">{{ api.title }} Exposes</div>
      <method-table :data="api.methods"></method-table>
    </template>
  </template>
  <template v-else>
    <div class="component-header">{{ api.title }} Options</div>
    <attribute-table :data="rows(api.options)"></attribute-table>
    <template v-if="api.methods.length">
      <div class="component-header">{{ api.title }} Methods</div>
      <method-table :data="api.methods"></method-table>
    </template>
  </template>
</template>

<script setup>
import { computed } from 'vue'
import meta from '../../meta/components.json'
import { useI18n } from '@/locale'
import { componentApi, functionApi, translator } from '@/api'

defineOptions({
  name: 'ApiTables'
})

const props = defineProps({
  name: String
})

const i18n = useI18n()
const api = computed(() => {
  const dict = i18n.value
  const t = translator(dict)
  return props.name.startsWith('use') ? functionApi(meta, t, dict, props.name) : componentApi(meta, t, props.name)
})
const rows = (list) => list.map((r) => ({ ...r, prop: r.required ? `${r.name} *` : r.name }))
</script>
