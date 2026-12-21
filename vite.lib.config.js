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
      compilerOptions: { removeComments: false },
      cleanVueFileName: true,
      beforeWriteFile: (filePath, content) => ({
        filePath,
        content: content.replace(/^[ \t]*\/\/(?!\/ <reference).*\n/gm, '')
      })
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
    assetsInlineLimit: 0,
    rollupOptions: {
      input: r('./packages/index.ts'),
      preserveEntrySignatures: 'strict',
      external: ['vue'],
      output: {
        format: 'es',
        preserveModules: true,
        preserveModulesRoot: r('./packages'),
        entryFileNames: (chunk) => chunk.name === 'index' ? 'zui.js' : '[name].js',
        assetFileNames: (info) => (info.names?.[0] ?? info.name ?? '').endsWith('.css') ? 'zui.css' : 'assets/[name]-[hash][extname]'
      }
    }
  }
})
