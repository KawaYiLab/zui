import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as sass from 'sass'
import ts from 'typescript'
import { createChecker } from 'vue-component-meta'

const root = fileURLToPath(new URL('..', import.meta.url))
const outFile = path.join(root, 'meta/components.json')
const rel = (p) => path.relative(root, p).split(path.sep).join('/')
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

function listComponents() {
  const index = fs.readFileSync(path.join(root, 'packages/index.ts'), 'utf8')
  const list = []
  for (const [, name, dir] of index.matchAll(/^import (Z\w+)(?:,\s*\{[^}]*\})? from 'zui\/([\w-]+)\/index'/gm)) {
    const entryDir = path.join(root, 'packages', dir)
    const entry = fs.readFileSync(path.join(entryDir, 'index.ts'), 'utf8')
    const m = entry.match(/^import \w+ from '(\.[^']+)'/m)
    if (!m) throw new Error(`packages/${dir}/index.ts: 没找到组件的 import`)
    let file = path.resolve(entryDir, m[1])
    if (!fs.existsSync(file)) file += '.ts'
    list.push({ name, file })
  }
  return list
}

function literalValues(type) {
  const parts = type.isUnion() ? type.types : [type]
  const values = []
  for (const t of parts) {
    if (t.flags & 32768 ) continue
    if (!t.isStringLiteral()) return undefined
    values.push(t.value)
  }
  return values.length ? values : undefined
}

const typeText = (text, values) =>
  values ? values.map((v) => `'${v}'`).join(' | ') : clean(text).replace(/ \| undefined$/, '')

const declOrder = (item) => {
  const d = item.getDeclarations()[0]
  return d ? [d.file, d.range[0]] : ['', 0]
}
const byDecl = (a, b) => {
  const [fa, ra] = declOrder(a)
  const [fb, rb] = declOrder(b)
  return fa === fb ? ra - rb : fa < fb ? -1 : 1
}

const clean = (t) => t.replace(/\s+/g, ' ').trim()

const typeFlags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType
function printType(tc, type) {
  if (!type.isUnion()) return tc.typeToString(type, undefined, typeFlags)
  const parts = type.types.map((t) => tc.typeToString(t, undefined, typeFlags)).filter((t) => t !== 'undefined')
  if (parts.includes('true') && parts.includes('false')) {
    parts.splice(parts.indexOf('true'), 1)
    parts.splice(parts.indexOf('false'), 1, 'boolean')
  }
  return parts.map((t) => (parts.length > 1 && t.includes('=>') ? `(${t})` : t)).join(' | ')
}

function componentMeta(checker, { name, file }) {
  const tc = checker.getProgram().getTypeChecker()
  const meta = checker.getComponentMeta(file)
  const props = meta.props
    .filter((p) => !p.global)
    .sort(byDecl)
    .map((p) => {
      const typeObj = p.getTypeObject()
      const values = literalValues(typeObj)
      const out = { name: p.name, type: typeText(printType(tc, typeObj), values) }
      if (values) out.values = values
      if (p.default !== undefined && p.default !== 'undefined') out.default = p.default
      if (p.required) out.required = true
      return out
    })
  const propNames = new Set(meta.props.map((p) => p.name))
  return {
    name,
    tag: 'z-' + kebab(name.slice(1)),
    file: rel(file),
    props,
    events: meta.events.map((e) => ({ name: e.name, signature: clean(e.signature) })),
    slots: meta.slots.map((s) => ({ name: s.name, type: clean(s.type) })),
    exposed: meta.exposed
      .filter((e) => !propNames.has(e.name) && !e.name.startsWith('$'))
      .map((e) => ({ name: e.name, type: clean(e.type) }))
  }
}

function optionTypes(checker, names) {
  const program = checker.getProgram()
  const source = program.getSourceFile(path.join(root, 'src/types.ts'))
  const tc = program.getTypeChecker()
  const out = {}
  for (const stmt of source.statements) {
    const n = stmt.name?.text
    if (!names.includes(n)) continue
    const type = tc.getTypeAtLocation(stmt.name)
    out[n] = type.getProperties().map((sym) => {
      const decl = sym.valueDeclaration ?? sym.declarations?.[0]
      const t = tc.getTypeOfSymbolAtLocation(sym, decl)
      const values = literalValues(tc.getNonNullableType(t))
      const item = { name: sym.name, type: typeText(printType(tc, tc.getNonNullableType(t)), values) }
      if (values) item.values = values
      const def = sym.getJsDocTags(tc).find((tag) => tag.name === 'default')
      if (def) item.default = def.text?.map((x) => x.text).join('').trim()
      if (!(sym.flags & 4 ) || !decl.questionToken) item.required = true
      return item
    })
  }
  return out
}

function themeTokens() {
  const theme = path.join(root, 'packages/theme')
  const src = "@use 'var.scss' as *;\n" + fs.readFileSync(path.join(theme, 'tokens.scss'), 'utf8')
  const css = sass.compileString(src, { loadPaths: [theme], style: 'expanded' }).css
  return [...css.matchAll(/^\s*(--z-[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => ({ name, value: value.trim() }))
}

function iconNames() {
  const css = fs.readFileSync(path.join(root, 'packages/theme/icon.css'), 'utf8')
  return [...new Set([...css.matchAll(/\.z-icon-([\w-]+)\)?::?before/g)].map((m) => m[1]))]
}

const checker = createChecker(path.join(root, 'tsconfig.json'), { forceUseTs: true, printer: { newLine: 1 } })
const components = listComponents().map((c) => componentMeta(checker, c))
const data = {
  components,
  options: optionTypes(checker, ['MessageOptions', 'ConfirmOptions', 'WipeOptions']),
  tokens: themeTokens(),
  icons: iconNames()
}
const json = JSON.stringify(data, null, 2) + '\n'

if (process.argv.includes('--check')) {
  const old = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : ''
  if (old !== json) {
    console.error('meta/components.json 和源码不一致，运行 npm run meta 重新生成后提交。')
    process.exit(1)
  }
} else {
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, json)
  console.log(`meta/components.json：${components.length} 个组件`)
}
