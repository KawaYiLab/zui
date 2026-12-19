import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: r('./'),
  base: './',
  plugins: [vue()],
  resolve: {
    alias: {
      'zui': r('./packages'),
      '@src': r('./src'),
      '@': r('./examples')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import 'zui/theme/var.scss';\n`,
        silenceDeprecations: ['import', 'global-builtin']
      }
    }
  },
  build: {
    outDir: r('./dist'),
    emptyOutDir: true
  },
  server: { host: '127.0.0.1' }
})
