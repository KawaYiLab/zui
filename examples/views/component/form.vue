<template>
  <div class="component">
    <div class="component-title">{{ $t('component.form.title') }}</div>
    <div class="component-header">{{ $t('component.form.usage') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-form label-width="120px" class="form-basic">
          <z-form-item :label="$t('component.form.nickname')">
            <z-input v-model="nickname" :placeholder="$t('component.input.placeholder')"></z-input>
          </z-form-item>
          <z-form-item :label="$t('component.form.zone')">
            <z-select v-model="zone" :placeholder="$t('component.select.placeholder')">
              <z-option value="all" :label="$t('component.form.zone-all')"></z-option>
              <z-option value="water" :label="$t('component.form.zone-water')"></z-option>
              <z-option value="guide" :label="$t('component.form.zone-guide')"></z-option>
            </z-select>
          </z-form-item>
          <z-form-item :label="$t('component.form.public')">
            <z-switch v-model="isPublic"></z-switch>
          </z-form-item>
          <z-form-item :label="$t('component.form.notify')">
            <z-radio-group v-model="notify">
              <z-radio value="all">{{ $t('component.form.notify-all') }}</z-radio>
              <z-radio value="mention">{{ $t('component.form.notify-mention') }}</z-radio>
            </z-radio-group>
          </z-form-item>
        </z-form>
      </div>
      <source-code collapse :code="codes.general"></source-code>
    </div>
    <div class="component-header">{{ $t('component.form.align') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-radio-group v-model="labelPosition">
          <z-radio-button value="left">{{ $t('component.form.left') }}</z-radio-button>
          <z-radio-button value="right">{{ $t('component.form.right') }}</z-radio-button>
          <z-radio-button value="top">{{ $t('component.form.top') }}</z-radio-button>
        </z-radio-group>
      </div>
      <div class="component-preview-line">
        <z-form label-width="120px" :label-position="labelPosition" class="form-position">
          <z-form-item :label="$t('component.form.nickname')">
            <z-input :placeholder="$t('component.input.placeholder')"></z-input>
          </z-form-item>
          <z-form-item :label="$t('component.form.email')">
            <z-input type="email" :placeholder="$t('component.input.placeholder')"></z-input>
          </z-form-item>
        </z-form>
      </div>
      <source-code collapse :code="codes.align"></source-code>
    </div>
    <div class="component-header">{{ $t('component.form.message') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-form label-position="top" class="form-message">
          <z-form-item :label="$t('component.form.password')" required :hint="$t('component.form.password-hint')">
            <z-input v-model="password" type="password" :placeholder="$t('component.input.placeholder')"></z-input>
          </z-form-item>
          <z-form-item
            :label="$t('component.form.confirm')"
            required
            :error="confirm && confirm !== password ? $t('component.form.confirm-error') : ''"
          >
            <z-input v-model="confirm" type="password" :placeholder="$t('component.input.placeholder')"></z-input>
          </z-form-item>
          <z-form-item :label="$t('component.form.code')">
            <z-input :placeholder="$t('component.input.placeholder')">
              <template #append>
                <z-button>{{ $t('component.form.send') }}</z-button>
              </template>
            </z-input>
          </z-form-item>
        </z-form>
      </div>
      <source-code collapse :code="codes.message"></source-code>
    </div>
    <div class="component-header">{{ $t('component.form.inline') }}</div>
    <div class="component-preview">
      <div class="component-preview-line">
        <z-form inline>
          <z-form-item :label="$t('component.form.keyword')">
            <z-input :placeholder="$t('component.input.placeholder')" class="form-inline-input"></z-input>
          </z-form-item>
          <z-form-item :label="$t('component.form.zone-filter')">
            <z-select :placeholder="$t('component.select.placeholder')" class="form-inline-input">
              <z-option value="all" :label="$t('component.form.zone-all')"></z-option>
              <z-option value="water" :label="$t('component.form.zone-water')"></z-option>
              <z-option value="guide" :label="$t('component.form.zone-guide')"></z-option>
            </z-select>
          </z-form-item>
          <z-form-item>
            <z-button>{{ $t('component.form.search') }}</z-button>
          </z-form-item>
        </z-form>
      </div>
      <source-code collapse :code="codes.inline"></source-code>
    </div>
    <div class="component-header">Form Attributes</div>
    <attribute-table :data="formAttributes"></attribute-table>
    <div class="component-header">Form Events</div>
    <event-table :data="formEvents"></event-table>
    <div class="component-header">Form-Item Attributes</div>
    <attribute-table :data="formItemAttributes"></attribute-table>
    <div class="component-header">Form-Item Slots</div>
    <slot-table :data="formItemSlots"></slot-table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { $t } from '@/locale'

const nickname = ref('')
const zone = ref('all')
const isPublic = ref(true)
const notify = ref('all')
const labelPosition = ref('right')
const password = ref('zenless01')
const confirm = ref('zenless02')
const codes = computed(() => ({
  general: `<z-form label-width="120px" style="width: 520px;">
  <z-form-item label="${$t('component.form.nickname')}">
    <z-input v-model="nickname" placeholder="${$t('component.input.placeholder')}"></z-input>
  </z-form-item>
  <z-form-item label="${$t('component.form.zone')}">
    <z-select v-model="zone" placeholder="${$t('component.select.placeholder')}">
      <z-option value="all" label="${$t('component.form.zone-all')}"></z-option>
      <z-option value="water" label="${$t('component.form.zone-water')}"></z-option>
      <z-option value="guide" label="${$t('component.form.zone-guide')}"></z-option>
    </z-select>
  </z-form-item>
  <z-form-item label="${$t('component.form.public')}">
    <z-switch v-model="isPublic"></z-switch>
  </z-form-item>
  <z-form-item label="${$t('component.form.notify')}">
    <z-radio-group v-model="notify">
      <z-radio value="all">${$t('component.form.notify-all')}</z-radio>
      <z-radio value="mention">${$t('component.form.notify-mention')}</z-radio>
    </z-radio-group>
  </z-form-item>
</z-form>

<script setup>
import { ref } from 'vue'

const nickname = ref('')
const zone = ref('all')
const isPublic = ref(true)
const notify = ref('all')
<\/script>`,
  align: `<z-radio-group v-model="labelPosition">
  <z-radio-button value="left">${$t('component.form.left')}</z-radio-button>
  <z-radio-button value="right">${$t('component.form.right')}</z-radio-button>
  <z-radio-button value="top">${$t('component.form.top')}</z-radio-button>
</z-radio-group>
<z-form label-width="120px" :label-position="labelPosition" style="width: 420px;">
  <z-form-item label="${$t('component.form.nickname')}">
    <z-input placeholder="${$t('component.input.placeholder')}"></z-input>
  </z-form-item>
  <z-form-item label="${$t('component.form.email')}">
    <z-input type="email" placeholder="${$t('component.input.placeholder')}"></z-input>
  </z-form-item>
</z-form>

<script setup>
import { ref } from 'vue'

const labelPosition = ref('right')
<\/script>`,
  message: `<z-form label-position="top" style="width: 420px;">
  <z-form-item label="${$t('component.form.password')}" required :hint="$t('component.form.password-hint')">
    <z-input v-model="password" type="password" placeholder="${$t('component.input.placeholder')}"></z-input>
  </z-form-item>
  <z-form-item
    label="${$t('component.form.confirm')}"
    required
    :error="confirm && confirm !== password ? '${$t('component.form.confirm-error')}' : ''"
  >
    <z-input v-model="confirm" type="password" placeholder="${$t('component.input.placeholder')}"></z-input>
  </z-form-item>
  <z-form-item label="${$t('component.form.code')}">
    <z-input placeholder="${$t('component.input.placeholder')}">
      <template #append>
        <z-button>${$t('component.form.send')}</z-button>
      </template>
    </z-input>
  </z-form-item>
</z-form>

<script setup>
import { ref } from 'vue'

const password = ref('zenless01')
const confirm = ref('zenless02')
<\/script>`,
  inline: `<z-form inline>
  <z-form-item label="${$t('component.form.keyword')}">
    <z-input placeholder="${$t('component.input.placeholder')}" style="width: 200px;"></z-input>
  </z-form-item>
  <z-form-item label="${$t('component.form.zone-filter')}">
    <z-select placeholder="${$t('component.select.placeholder')}" style="width: 200px;">
      <z-option value="all" label="${$t('component.form.zone-all')}"></z-option>
      <z-option value="water" label="${$t('component.form.zone-water')}"></z-option>
      <z-option value="guide" label="${$t('component.form.zone-guide')}"></z-option>
    </z-select>
  </z-form-item>
  <z-form-item>
    <z-button>${$t('component.form.search')}</z-button>
  </z-form-item>
</z-form>`
}))
const formAttributes = computed(() => [{
  prop: 'inline',
  desc: $t('attribute.form.inline'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'label-width',
  desc: $t('attribute.form.label-width'),
  type: 'string / number'
}, {
  prop: 'label-position',
  desc: $t('attribute.form.label-position'),
  type: 'string',
  values: 'left / right / top',
  default: 'right'
}])
const formItemAttributes = computed(() => [{
  prop: 'label',
  desc: $t('attribute.form-item.label'),
  type: 'string'
}, {
  prop: 'label-width',
  desc: $t('attribute.form-item.label-width'),
  type: 'string / number'
}, {
  prop: 'required',
  desc: $t('attribute.form-item.required'),
  type: 'boolean',
  default: 'false'
}, {
  prop: 'hint',
  desc: $t('attribute.form-item.hint'),
  type: 'string'
}, {
  prop: 'error',
  desc: $t('attribute.form-item.error'),
  type: 'string'
}])
const formItemSlots = computed(() => [{
  name: 'default',
  desc: $t('slot.form-item.default')
}, {
  name: 'label',
  desc: $t('slot.form-item.label')
}, {
  name: 'hint',
  desc: $t('slot.form-item.hint')
}, {
  name: 'error',
  desc: $t('slot.form-item.error')
}])
const formEvents = computed(() => [{
  name: 'submit',
  desc: $t('event.form.submit'),
  params: 'event: Event'
}])
</script>

<style scoped>
.form-basic {
  width: 520px;
}
.form-position,
.form-message {
  width: 420px;
}
.form-inline-input {
  width: 200px;
}
</style>
