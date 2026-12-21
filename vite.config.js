import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { buildDocs } from './scripts/build-docs.mjs'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

function docsFiles() {
  return {
    name: 'zui-docs-files',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const base = server.config.base || '/'
        const url = decodeURIComponent((req.url ?? '').split('?')[0])
        if (!url.startsWith(base) || !/\.(md|txt)$/.test(url)) return next()
        const file = (await buildDocs()).site[url.slice(base.length)]
        if (file === undefined) return next()
        res.setHeader('Content-Type', `${url.endsWith('.md') ? 'text/markdown' : 'text/plain'}; charset=utf-8`)
        res.end(file)
      })
    },
    async generateBundle() {
      for (const [fileName, source] of Object.entries((await buildDocs()).site)) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    }
  }
}

export default defineConfig({
  root: r('./'),
  base: './',
  plugins: [vue(), docsFiles()],
  resolve: {
    alias: {
      '@kawayilab/zui': r('./packages/index.ts'),
      'zui': r('./packages'),
      '@src': r('./src'),
      '@': r('./examples')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use 'zui/theme/var.scss' as *;\n`
      }
    }
  },
  build: {
    outDir: r('./dist'),
    emptyOutDir: true
  },
  server: { host: '127.0.0.1' }
})
