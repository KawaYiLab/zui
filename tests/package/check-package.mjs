import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const pkgDir = dirname(require.resolve('@kawayilab/zui/package.json'))
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
const errors = []

const entries = [
  pkg.main, pkg.module, pkg.types, pkg.exports['.'].types, pkg.exports['.'].import, pkg.exports['./style.css'],
  pkg['web-types'], 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'AGENTS.md', 'docs/llms.txt', 'docs/components/button.md', 'docs/en/llms.txt'
]
for (const entry of entries) {
  if (!existsSync(join(pkgDir, entry))) errors.push(`入口文件不存在：${entry}`)
}

const cssPath = join(pkgDir, pkg.exports['./style.css'])
const css = readFileSync(cssPath, 'utf8')
const urls = [...css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:'))
for (const url of new Set(urls)) {
  if (!existsSync(resolve(dirname(cssPath), url.split(/[?#]/)[0]))) errors.push(`CSS 引用的文件不存在：${url}`)
}

const counts = new Map()
for (const url of urls) counts.set(url, (counts.get(url) ?? 0) + 1)
for (const [url, n] of counts) {
  if (n > 1) errors.push(`${url} 在 zui.css 里引用了 ${n} 次，把它加进 packages/theme/var.scss 的 $z-shared-assets`)
}

for (const file of readdirSync(join(pkgDir, 'lib'), { recursive: true })) {
  if (file.endsWith('.js') && readFileSync(join(pkgDir, 'lib', file), 'utf8').includes('resolveComponent')) {
    errors.push(`lib/${file} 用到了没有 import 的组件`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`入口 ${entries.length} 个、CSS 引用的文件 ${new Set(urls).size} 个都在；zui.css ${(css.length / 1024).toFixed(0)} KB`)
