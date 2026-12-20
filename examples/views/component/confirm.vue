<template>
  <div class="component">
    <div class="component-title">{{ $t('component.confirm.title') }}</div>
    <div class="component-header">{{ $t('component.confirm.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openBasic">{{ $t('component.confirm.open') }}</z-button>
        <span class="confirm-result">{{ result }}</span>
      </div>
      <source-code :code="codes.general" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.confirm.dialog') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openDialog">{{ $t('component.confirm.open') }}</z-button>
      </div>
      <source-code :code="codes.dialog" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.confirm.alert') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openAlert">{{ $t('component.confirm.open') }}</z-button>
      </div>
      <source-code :code="codes.alert" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.confirm.danger') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openDanger">{{ $t('component.confirm.open') }}</z-button>
      </div>
      <source-code :code="codes.danger" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.confirm.checkbox') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-button @click="openCheckbox">{{ $t('component.confirm.open') }}</z-button>
        <span class="confirm-result">{{ checkResult }}</span>
      </div>
      <source-code :code="codes.checkbox" collapse></source-code>
    </div>
    <div class="component-header">{{ $t('component.confirm.import') }}</div>
    <source-code class="component-codeblock" :code="codes.usage" lang="js"></source-code>
    <div class="component-content" v-html="$t('component.confirm.import-desc')"></div>
    <div class="component-header">Confirm Options</div>
    <attribute-table :data="confirmOptions"></attribute-table>
    <div class="component-header">Confirm Methods</div>
    <method-table :data="confirmMethods"></method-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useConfirm } from 'zui'
import { $t } from '@/locale'

const confirm = useConfirm()
const result = ref('')
const checkResult = ref('')

const openBasic = async () => {
  const ok = await confirm({
    title: $t('component.confirm.basic-title'),
    message: $t('component.confirm.basic-text')
  })
  result.value = ok ? $t('component.confirm.confirmed') : $t('component.confirm.cancelled')
}
const openDialog = () => confirm({
  type: 'dialog',
  title: $t('component.confirm.dialog-title'),
  message: $t('component.confirm.dialog-text')
})
const openAlert = () => confirm({
  message: $t('component.confirm.alert-text'),
  showCancel: false
})
const openDanger = () => confirm({
  title: $t('component.confirm.danger-title'),
  message: $t('component.confirm.danger-text'),
  confirmText: $t('component.confirm.danger-ok'),
  danger: true
})
const openCheckbox = async () => {
  let checked = false
  const ok = await confirm({
    type: 'dialog',
    title: $t('component.confirm.check-title'),
    message: $t('component.confirm.check-text'),
    checkbox: $t('component.confirm.check-label'),
    onCheck: (value) => { checked = value }
  })
  checkResult.value = `${ok ? $t('component.confirm.confirmed') : $t('component.confirm.cancelled')} · ${$t('component.confirm.check-label')}: ${checked}`
}

const js = (s) => s.replace(/\n/g, '\\n')
const codes = computed(() => ({
  general: `<z-button @click="open">${$t('component.confirm.open')}</z-button>

<script setup>
import { useConfirm } from 'zui'

const confirm = useConfirm()
const open = async () => {
  const ok = await confirm({
    title: '${$t('component.confirm.basic-title')}',
    message: '${$t('component.confirm.basic-text')}'
  })
  if (!ok) return
}
<\/script>`,
  dialog: `confirm({
  type: 'dialog',
  title: '${$t('component.confirm.dialog-title')}',
  message: '${js($t('component.confirm.dialog-text'))}'
})`,
  alert: `confirm({
  message: '${$t('component.confirm.alert-text')}',
  showCancel: false
})`,
  danger: `confirm({
  title: '${$t('component.confirm.danger-title')}',
  message: '${$t('component.confirm.danger-text')}',
  confirmText: '${$t('component.confirm.danger-ok')}',
  danger: true
})`,
  checkbox: `let checked = false
const ok = await confirm({
  type: 'dialog',
  title: '${$t('component.confirm.check-title')}',
  message: '${$t('component.confirm.check-text')}',
  checkbox: '${$t('component.confirm.check-label')}',
  onCheck: (value) => { checked = value }
})`,
  usage: `import { useConfirm } from 'zui'

const confirm = useConfirm()
const ok = await confirm('${$t('component.confirm.alert-text')}')`
}))

const confirmOptions = computed(() => [{
  prop: 'type',
  desc: $t('option.confirm.type'),
  type: 'string',
  values: 'band / dialog',
  default: 'band'
}, {
  prop: 'title',
  desc: $t('option.confirm.title'),
  type: 'string'
}, {
  prop: 'message',
  desc: $t('option.confirm.message'),
  type: 'string / () => VNode'
}, {
  prop: 'confirmText',
  desc: $t('option.confirm.confirmText'),
  type: 'string',
  default: $t('option.confirm.confirm-default')
}, {
  prop: 'cancelText',
  desc: $t('option.confirm.cancelText'),
  type: 'string',
  default: $t('option.confirm.cancel-default')
}, {
  prop: 'showCancel',
  desc: $t('option.confirm.showCancel'),
  type: 'boolean',
  default: 'true'
}, {
  prop: 'danger',
  desc: $t('option.confirm.danger'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'checkbox',
  desc: $t('option.confirm.checkbox'),
  type: 'string'
}, {
  prop: 'checked',
  desc: $t('option.confirm.checked'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'onCheck',
  desc: $t('option.confirm.onCheck'),
  type: '(checked: boolean) => void'
}, {
  prop: 'width',
  desc: $t('option.confirm.width'),
  type: 'string / number'
}, {
  prop: 'customClass',
  desc: $t('option.confirm.customClass'),
  type: 'string'
}, {
  prop: 'maskClosable',
  desc: $t('option.confirm.maskClosable'),
  type: 'boolean',
  default: 'true'
}])
const confirmMethods = computed(() => [{
  name: 'close',
  desc: $t('method.confirm.close')
}])
</script>

<style scoped>
.confirm-result {
  margin-left: 16px;
  color: #999;
}
</style>
