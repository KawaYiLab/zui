<template>
  <div class="component">
    <div class="component-title">{{ $t('component.badge.title') }}</div>
    <div class="component-header">{{ $t('component.badge.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-badge :value="1">
          <z-button>{{ $t('component.badge.mail') }}</z-button>
        </z-badge>
        <z-badge :value="42">
          <z-button>{{ $t('component.badge.task') }}</z-button>
        </z-badge>
        <z-badge value="99+">
          <z-button>{{ $t('component.badge.shop') }}</z-button>
        </z-badge>
      </div>
      <source-code :code="codes.general" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.badge.dot') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-badge is-dot>
          <z-button>{{ $t('component.badge.mail') }}</z-button>
        </z-badge>
        <z-badge is-dot>
          <z-button>{{ $t('component.badge.task') }}</z-button>
        </z-badge>
      </div>
      <source-code :code="codes.dot" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.badge.type') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-badge :value="5" type="primary">
          <z-button>{{ $t('component.badge.primary') }}</z-button>
        </z-badge>
        <z-badge :value="5" type="success">
          <z-button>{{ $t('component.badge.success') }}</z-button>
        </z-badge>
        <z-badge :value="5" type="warning">
          <z-button>{{ $t('component.badge.warning') }}</z-button>
        </z-badge>
        <z-badge :value="5" type="ether">
          <z-button>{{ $t('component.badge.ether') }}</z-button>
        </z-badge>
        <z-badge :value="5" type="ice">
          <z-button>{{ $t('component.badge.ice') }}</z-button>
        </z-badge>
      </div>
      <div class="component-preview-line">
        <z-badge is-dot type="primary">
          <z-button>{{ $t('component.badge.primary') }}</z-button>
        </z-badge>
        <z-badge is-dot type="success">
          <z-button>{{ $t('component.badge.success') }}</z-button>
        </z-badge>
        <z-badge is-dot type="warning">
          <z-button>{{ $t('component.badge.warning') }}</z-button>
        </z-badge>
        <z-badge is-dot type="ether">
          <z-button>{{ $t('component.badge.ether') }}</z-button>
        </z-badge>
        <z-badge is-dot type="ice">
          <z-button>{{ $t('component.badge.ice') }}</z-button>
        </z-badge>
      </div>
      <source-code :code="codes.type" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.badge.new') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-badge is-new>
          <z-button>{{ $t('component.badge.shop') }}</z-button>
        </z-badge>
      </div>
      <source-code :code="codes.isNew" collapse></source-code>
    </div>
    <div class="component-header">Badge Attributes</div>
    <attribute-table :data="badgeAttributes"></attribute-table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { $t } from '@/locale'

const codes = computed(() => ({
  general: `<z-badge :value="1">
  <z-button>${$t('component.badge.mail')}</z-button>
</z-badge>
<z-badge :value="42">
  <z-button>${$t('component.badge.task')}</z-button>
</z-badge>
<z-badge value="99+">
  <z-button>${$t('component.badge.shop')}</z-button>
</z-badge>`,
  dot: `<z-badge is-dot>
  <z-button>${$t('component.badge.mail')}</z-button>
</z-badge>`,
  type: `<z-badge :value="5" type="primary">
  <z-button>${$t('component.badge.primary')}</z-button>
</z-badge>
<z-badge :value="5" type="success">
  <z-button>${$t('component.badge.success')}</z-button>
</z-badge>
<z-badge :value="5" type="warning">
  <z-button>${$t('component.badge.warning')}</z-button>
</z-badge>
<z-badge :value="5" type="ether">
  <z-button>${$t('component.badge.ether')}</z-button>
</z-badge>
<z-badge :value="5" type="ice">
  <z-button>${$t('component.badge.ice')}</z-button>
</z-badge>
<z-badge is-dot type="primary">
  <z-button>${$t('component.badge.primary')}</z-button>
</z-badge>
<z-badge is-dot type="success">
  <z-button>${$t('component.badge.success')}</z-button>
</z-badge>
<z-badge is-dot type="warning">
  <z-button>${$t('component.badge.warning')}</z-button>
</z-badge>
<z-badge is-dot type="ether">
  <z-button>${$t('component.badge.ether')}</z-button>
</z-badge>
<z-badge is-dot type="ice">
  <z-button>${$t('component.badge.ice')}</z-button>
</z-badge>`,
  isNew: `<z-badge is-new>
  <z-button>${$t('component.badge.shop')}</z-button>
</z-badge>`
}))
const badgeAttributes = computed(() => [{
  prop: 'type',
  desc: $t('attribute.badge.type'),
  type: 'string',
  values: 'primary / success / danger / warning / info /\nether / fire / electric / ice / physical'
}, {
  prop: 'is-dot',
  desc: $t('attribute.badge.is-dot'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'value',
  desc: $t('attribute.badge.value'),
  type: 'string / number'
}, {
  prop: 'is-new',
  desc: $t('attribute.badge.is-new'),
  type: 'boolean',
  default: 'false'
}])
</script>

<style scoped lang="scss">
.z-badge+.z-badge {
  margin-left: 40px;
}
</style>