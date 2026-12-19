<template>
  <div class="component">
    <div class="component-title">{{ $t('getting-started.title') }}</div>
    <div class="component-content" v-html="$t('getting-started.brief')"></div>
    <div class="component-header">{{ $t('getting-started.install') }}</div>
    <div class="component-content" v-html="$t('getting-started.install-desc')"></div>
    <source-code class="component-codeblock" :code="codes.install" lang="bash"></source-code>
    <div class="component-content" v-html="$t('getting-started.css-desc')"></div>
    <source-code class="component-codeblock" :code="codes.css" lang="css"></source-code>
    <div class="component-header">{{ $t('getting-started.import') }}</div>
    <div class="component-content" v-html="$t('getting-started.import-desc')"></div>
    <source-code class="component-codeblock" :code="codes.import" lang="js"></source-code>
    <div class="component-header">{{ $t('getting-started.config') }}</div>
    <div class="component-content" v-html="$t('getting-started.config-desc')"></div>
    <source-code class="component-codeblock" :code="codes.globals" lang="js"></source-code>
    <div class="component-content" v-html="$t('getting-started.config-part')"></div>
    <source-code class="component-codeblock" :code="codes.setGlobals" lang="js"></source-code>
    <div class="component-header">{{ $t('getting-started.i18n') }}</div>
    <div class="component-content">{{ $t('getting-started.i18n-desc') }}</div>
    <source-code class="component-codeblock" :code="codes.i18n" lang="js"></source-code>
    <div class="component-header">{{ $t('getting-started.notes') }}</div>
    <div class="component-content" v-html="$t('getting-started.notes-desc')"></div>
  </div>
</template>

<script setup>
const codes = {
  install: `npm i @kawayilab/zui`,
  css: `*, *::before, *::after {
  box-sizing: border-box;
}`,
  import: `import { createApp } from 'vue'
import Zui from '@kawayilab/zui'
import '@kawayilab/zui/style.css'
import App from './App.vue'

const app = createApp(App)

app.use(Zui)
app.mount('#app')`,
  globals: `app.use(Zui, {
  isBold: false,
  isItalic: true
})`,
  setGlobals: `import { useZenless } from '@kawayilab/zui'

const zenless = useZenless()

zenless.isBold = true
zenless.isItalic = true`,
  i18n: `import Zui, { locale } from '@kawayilab/zui'

app.use(Zui, {
  locale: locale.zhCn
})`
}
</script>
