import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: r('./'),
  publicDir: false,
  plugins: [vue()],
  resolve: {
    alias: {
      zui: r('./packages'),
      '@src': r('./src')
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
  base: './',
  build: {
    outDir: r('./lib'),
    emptyOutDir: true,
    sourcemap: false,
    minify: true,
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: r('./packages/index.js'),
      preserveEntrySignatures: 'strict',
      external: ['vue', /^throttle-debounce(\/|$)/],
      output: {
        format: 'es',
        entryFileNames: 'zui.js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: (info) => (info.names?.[0] ?? info.name ?? '').endsWith('.css') ? 'zui.css' : 'assets/[name]-[hash][extname]'
      }
    }
  }
})
