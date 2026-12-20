import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { fileURLToPath } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: r('./'),
  publicDir: false,
  plugins: [
    vue(),
    dts({
      tsconfigPath: r('./tsconfig.json'),
      entryRoot: r('./'),
      outDir: r('./types'),
      include: ['packages/**/*.ts', 'packages/**/*.vue', 'src/**/*.ts'],
      compilerOptions: { removeComments: true },
      cleanVueFileName: true
    })
  ],
  resolve: {
    alias: {
      zui: r('./packages'),
      '@src': r('./src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use 'zui/theme/var.scss' as *;\n`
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
      input: r('./packages/index.ts'),
      preserveEntrySignatures: 'strict',
      external: ['vue'],
      output: {
        format: 'es',
        entryFileNames: 'zui.js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: (info) => (info.names?.[0] ?? info.name ?? '').endsWith('.css') ? 'zui.css' : 'assets/[name]-[hash][extname]'
      }
    }
  }
})
