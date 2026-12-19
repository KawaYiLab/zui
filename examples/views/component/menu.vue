<template>
  <div class="component">
    <div class="component-title">{{ $t('component.menu.title') }}</div>
    <div class="component-header">{{ $t('component.menu.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-menu v-model="value">
          <z-menu-item name="graphics" :title="$t('component.menu.graphics')"></z-menu-item>
          <z-menu-item name="input" :title="$t('component.menu.input')"></z-menu-item>
          <z-menu-item name="sound" :title="$t('component.menu.sound')"></z-menu-item>
          <z-menu-item name="language" :title="$t('component.menu.language')"></z-menu-item>
        </z-menu>
      </div>
      <source-code collapse :code="codes.general"></source-code>
    </div>
    <div class="component-header">Menu Attributes</div>
    <attribute-table :data="menuAttributes"></attribute-table>
    <div class="component-header">Menu Events</div>
    <event-table :data="menuEvents"></event-table>
    <div class="component-header">MenuItem Attributes</div>
    <attribute-table :data="menuItemAttributes"></attribute-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { $t } from '@/locale'

const value = ref('graphics')
const codes = computed(() => ({
  general: `<z-menu v-model="value">
  <z-menu-item name="graphics" title="${$t('component.menu.graphics')}"></z-menu-item>
  <z-menu-item name="input" title="${$t('component.menu.input')}"></z-menu-item>
  <z-menu-item name="sound" title="${$t('component.menu.sound')}"></z-menu-item>
  <z-menu-item name="language" title="${$t('component.menu.language')}"></z-menu-item>
</z-menu>

<script setup>
import { ref } from 'vue'

const value = ref('graphics')
<\/script>`
}))
const menuAttributes = computed(() => [{
  prop: 'v-model',
  desc: $t('attribute.menu.v-model'),
  type: 'string / number'
}, {
  prop: 'align',
  desc: $t('attribute.menu.align'),
  type: 'string',
  values: 'center / left',
  default: 'center'
}])
const menuEvents = computed(() => [{
  name: 'change',
  desc: $t('event.menu.change'),
  params: $t('event.menu.change-params')
}])
const menuItemAttributes = computed(() => [{
  prop: 'name',
  desc: $t('attribute.menu-item.name'),
  type: 'string / number'
}, {
  prop: 'title',
  desc: $t('attribute.menu-item.title'),
  type: 'string'
}, {
  prop: 'disabled',
  desc: $t('attribute.menu-item.disabled'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'icon',
  desc: $t('attribute.menu-item.icon'),
  type: 'string'
}])
</script>
