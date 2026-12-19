<template>
  <div class="component">
    <div class="component-title">{{ $t('getting-started.title') }}</div>
    <div class="component-content" v-html="$t('getting-started.brief')"></div>
    <div class="component-header">{{ $t('getting-started.install') }}</div>
    <div class="component-content" v-html="$t('getting-started.install-desc')"></div>
    <source-code class="component-codeblock" :code="codes.install" lang="bash"></source-code>
    <div class="component-content" v-html="$t('getting-started.deps-desc')"></div>
    <source-code class="component-codeblock" :code="codes.deps" lang="bash"></source-code>
    <div class="component-header">{{ $t('getting-started.vite') }}</div>
    <div class="component-content" v-html="$t('getting-started.vite-desc')"></div>
    <source-code class="component-codeblock" :code="codes.vite" lang="js"></source-code>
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
  install: `git submodule add https://github.com/KawaYiLab/zui.git zui`,
  deps: `npm i throttle-debounce
npm i -D sass`,
  vite: `// vite.config.js
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default {
  plugins: [vue()],
  resolve: {
    alias: {
      'zenless-ui': r('./zui/packages'),
      '@src': r('./zui/src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: \`@import 'zenless-ui/theme/var.scss';\\n\`,
        silenceDeprecations: ['import', 'global-builtin']
      }
    }
  }
}`,
  css: `*, *::before, *::after {
  box-sizing: border-box;
}`,
  import: `import { createApp } from 'vue'
import ZenlessUI from 'zenless-ui'
import App from './App.vue'

const app = createApp(App)

app.use(ZenlessUI)
app.mount('#app')`,
  globals: `app.use(ZenlessUI, {
  isBold: false,
  isItalic: true
})`,
  setGlobals: `import { useZenless } from 'zenless-ui'

const zenless = useZenless()

zenless.isBold = true
zenless.isItalic = true`,
  i18n: `import ZenlessUI, { locale } from 'zenless-ui'

app.use(ZenlessUI, {
  locale: locale.zhCn
})`
}
</script>
