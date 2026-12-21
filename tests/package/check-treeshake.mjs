import { build } from 'vite'

const entry = 'virtual:one-button'
const result = await build({
  configFile: false,
  logLevel: 'warn',
  plugins: [{
    name: 'one-button',
    resolveId: (id) => (id === entry ? id : undefined),
    load: (id) => (id === entry ? "import { ZButton } from '@kawayilab/zui'\nconsole.log(ZButton)" : undefined)
  }],
  build: { write: false, rollupOptions: { input: entry, external: ['vue'] } }
})
const { output } = Array.isArray(result) ? result[0] : result
const code = output.filter((o) => o.type === 'chunk').map((o) => o.code).join('\n')

const errors = []
if (!code.includes('ZButton')) errors.push('产物里没有 ZButton')
const extra = ['ZModal', 'ZSelect', 'ZTable', 'ZSlider', 'ZTabs'].filter((name) => code.includes(name))
if (extra.length) errors.push(`只引入 ZButton，产物里却带上了 ${extra.join('、')}`)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`只引入 ZButton 的产物 ${(code.length / 1024).toFixed(1)} KB（不含 Vue），没有带上其他组件`)
