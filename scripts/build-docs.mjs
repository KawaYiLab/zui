import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const SITE = 'https://interk.net/zui/'
const LANGS = [
  { id: 'zh', locale: 'zh-cn', dir: '' },
  { id: 'en', locale: 'en', dir: 'en/' }
]

const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const importFresh = (p) => import(pathToFileURL(path.join(root, p)).href + `?t=${Date.now()}`)

function htmlToMd(html, base) {
  return html
    .replace(/<code>([\s\S]*?)<\/code>/g, (_, c) => '`' + c + '`')
    .replace(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${text}](${/^[a-z]+:/.test(href) ? href : base + href})`)
    .replace(/<li>([\s\S]*?)<\/li>\s*/g, '- $1\n')
    .replace(/<ul>\s*/g, '\n\n').replace(/\s*<\/ul>/g, '\n\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<\/?(b|strong)>/g, '**')
    .replace(/<\/?(i|em)>/g, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')
const table = (head, rows) =>
  [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')

export async function loadDocsData() {
  const { pages, nav, pathOf } = await importFresh('examples/pages/index.js')
  const api = await importFresh('examples/api.js')
  const { browsers } = await importFresh('examples/browsers.js')
  const meta = JSON.parse(read('meta/components.json'))
  const pkg = JSON.parse(read('package.json'))
  const dicts = {}
  for (const l of LANGS) dicts[l.id] = (await importFresh(`examples/locale/lang/${l.locale}.js`)).default
  const demoDir = path.join(root, 'examples/demos')
  const demoFile = (name, lang) => {
    const en = path.join(demoDir, `${name}.en.vue`)
    return fs.readFileSync(lang === 'en' && fs.existsSync(en) ? en : path.join(demoDir, `${name}.vue`), 'utf8')
  }
  const snippetFile = (name, lang) => {
    const dir = path.join(demoDir, path.dirname(name))
    const base = path.basename(name)
    const files = fs.readdirSync(dir)
    const f = (lang === 'en' && files.find((x) => x.startsWith(`${base}.en.snippet.`))) || files.find((x) => x.startsWith(`${base}.snippet.`))
    return fs.readFileSync(path.join(dir, f), 'utf8')
  }
  return { pages, nav, pathOf, api, browsers, meta, pkg, dicts, demoFile, snippetFile }
}

const mdPath = (pathOf, page) => {
  const p = pathOf(page).slice(1)
  return (p.startsWith('component/') ? p.replace('component/', 'components/') : p) + '.md'
}

function apiMarkdown(d, lang, t, dict, name) {
  const g = (k) => t(`global.${k}`)
  const out = []
  if (name.startsWith('use')) {
    const a = d.api.functionApi(d.meta, t, dict, name)
    out.push(`### ${a.title} Options`, '', table([g('attr.prop'), g('attr.desc'), g('attr.type'), g('attr.values'), g('attr.default')],
      a.options.map((r) => [r.required ? `${r.name} *` : r.name, r.desc, r.type, r.values, r.default])))
    if (a.methods.length) out.push('', `### ${a.title} Methods`, '', table([g('method.name'), g('method.desc')], a.methods.map((r) => [r.name, r.desc])))
    return out.join('\n')
  }
  const a = d.api.componentApi(d.meta, t, name)
  out.push(`### ${a.title} Attributes`, '', table([g('attr.prop'), g('attr.desc'), g('attr.type'), g('attr.values'), g('attr.default')],
    a.attributes.map((r) => [r.required ? `${r.name} *` : r.name, r.desc, r.type, r.values, r.default])))
  if (a.slots.length) out.push('', `### ${a.title} Slots`, '', table([g('slot.name'), g('slot.desc')], a.slots.map((r) => [r.name, r.desc])))
  if (a.events.length) out.push('', `### ${a.title} Events`, '', table([g('event.name'), g('event.desc'), g('event.params')], a.events.map((r) => [r.name, r.desc, r.params])))
  if (a.methods.length) out.push('', `### ${a.title} Exposes`, '', table([g('method.name'), g('method.desc')], a.methods.map((r) => [r.name, r.desc])))
  return out.join('\n')
}

function pageMarkdown(d, lang, page) {
  const dict = d.dicts[lang]
  const t = d.api.translator(dict)
  const base = SITE
  const out = []
  let apiStarted = false
  for (const b of d.pages[page]) {
    if (b.type === 'title') out.push(`# ${t(b.key)}`)
    else if (b.type === 'header') out.push(`## ${t(b.key)}`)
    else if (b.type === 'content') out.push(htmlToMd(t(b.key) ?? '', base))
    else if (b.type === 'demo') out.push('```vue\n' + d.demoFile(b.name, lang).trimEnd() + '\n```')
    else if (b.type === 'code') out.push('```' + (b.lang === 'html' ? 'vue' : b.lang) + '\n' + d.snippetFile(b.name, lang).trimEnd() + '\n```')
    else if (b.type === 'api') {
      if (!apiStarted) out.push('## API')
      apiStarted = true
      out.push(apiMarkdown(d, lang, t, dict, b.name))
    } else if (b.type === 'custom' && b.component === 'token-table') {
      out.push(table([t('global.token.name'), t('global.token.value')], d.meta.tokens.map((x) => ['`' + x.name + '`', '`' + x.value + '`'])))
    } else if (b.type === 'custom' && b.component === 'browser-table') {
      out.push(table([t('global.browser.name'), t('global.browser.version')], d.browsers.map((x) => [x.name, x.version])))
    } else if (b.type === 'custom' && b.component === 'icon-gallery') {
      out.push(d.meta.icons.map((n) => '`' + n + '`').join(' '))
    }
  }
  return out.join('\n\n') + '\n'
}

function llmsTxt(d, lang, linkBase) {
  const dict = d.dicts[lang]
  const t = d.api.translator(dict)
  const intro = lang === 'en'
    ? '> A Vue 3 component library styled after the Zenless Zone Zero game UI. Install with `npm i @kawayilab/zui`, register with `app.use(Zui)` and import `@kawayilab/zui/style.css`. Components use the `z-` prefix, such as `<z-button>`.'
    : '> 仿绝区零界面的 Vue 3 组件库。`npm i @kawayilab/zui` 安装，`app.use(Zui)` 注册并引入 `@kawayilab/zui/style.css`。组件都以 `z-` 开头，例如 `<z-button>`。'
  const lines = ['# zui', '', intro, '']
  for (const g of d.nav) {
    lines.push(`## ${t(`layout.menu.${g.group}`)}`, '')
    for (const p of g.pages) lines.push(`- [${t(`layout.menu.${p}`)}](${linkBase}${mdPath(d.pathOf, p)})`)
    lines.push('')
  }
  lines.push(lang === 'en' ? '## Optional' : '## 其他', '', `- [llms-full.txt](${linkBase}llms-full.txt)`, '')
  return lines.join('\n')
}

function webTypes(d) {
  const dict = d.dicts.zh
  const t = d.api.translator(dict)
  const pageOf = {}
  for (const [page, blocks] of Object.entries(d.pages)) for (const b of blocks) if (b.type === 'api') pageOf[b.name] = page
  return {
    $schema: 'https://json.schemastore.org/web-types',
    framework: 'vue',
    name: d.pkg.name,
    version: d.pkg.version,
    'js-types-syntax': 'typescript',
    'description-markup': 'html',
    contributions: {
      html: {
        'vue-components': d.meta.components.map((c) => {
          const a = d.api.componentApi(d.meta, t, c.name)
          const page = pageOf[c.name]
          const url = page ? `${SITE}#${d.pathOf(page)}` : undefined
          return {
            name: c.name,
            source: { module: d.pkg.name, symbol: c.name },
            description: page ? t(`layout.menu.${page}`) : undefined,
            'doc-url': url,
            props: a.attributes.map((r, i) => {
              const p = c.props.filter((x) => !(d.api.internalProps[c.name] ?? []).includes(x.name))[i]
              return {
                name: p.name,
                description: r.desc || undefined,
                type: p.type,
                default: r.default || undefined,
                required: r.required || undefined
              }
            }),
            js: { events: a.events.map((e) => ({ name: e.name, description: e.desc || undefined })) },
            slots: a.slots.map((s) => ({ name: s.name, description: s.desc || undefined }))
          }
        })
      }
    }
  }
}

function mcpData(d) {
  const out = { name: d.pkg.name, version: d.pkg.version, site: SITE, components: [], functions: [], tokens: d.meta.tokens, icons: d.meta.icons, pages: {} }
  const pageOf = {}
  for (const [page, blocks] of Object.entries(d.pages)) for (const b of blocks) if (b.type === 'api') pageOf[b.name] = page
  const examplesOf = (page) => {
    const list = []
    let title = ''
    for (const b of d.pages[page] ?? []) {
      if (b.type === 'header') title = b.key
      if (b.type === 'demo') {
        const item = { name: b.name, title: {}, code: {} }
        for (const l of LANGS) {
          item.title[l.id] = d.api.translator(d.dicts[l.id])(title) ?? ''
          item.code[l.id] = d.demoFile(b.name, l.id)
        }
        list.push(item)
      }
    }
    return list
  }
  for (const c of d.meta.components) {
    const page = pageOf[c.name]
    const entry = { name: c.name, tag: c.tag, page: page ?? null, title: {}, api: {}, meta: c }
    for (const l of LANGS) {
      const t = d.api.translator(d.dicts[l.id])
      entry.title[l.id] = page ? t(`layout.menu.${page}`) : c.name
      entry.api[l.id] = d.api.componentApi(d.meta, t, c.name)
    }
    entry.examples = page ? examplesOf(page) : []
    out.components.push(entry)
  }
  for (const name of Object.keys(d.api.functions)) {
    const page = pageOf[name]
    const entry = { name, page, title: {}, api: {} }
    for (const l of LANGS) {
      const t = d.api.translator(d.dicts[l.id])
      entry.title[l.id] = t(`layout.menu.${page}`)
      entry.api[l.id] = d.api.functionApi(d.meta, t, d.dicts[l.id], name)
    }
    entry.examples = examplesOf(page)
    out.functions.push(entry)
  }
  for (const l of LANGS) {
    out.pages[l.id] = {}
    for (const page of Object.keys(d.pages)) out.pages[l.id][page] = pageMarkdown(d, l.id, page)
  }
  out.internalProps = d.api.internalProps
  return out
}

export async function buildDocs() {
  const d = await loadDocsData()
  const site = {}
  const pkgDocs = {}
  for (const l of LANGS) {
    const full = []
    for (const g of d.nav) {
      for (const page of g.pages) {
        const md = pageMarkdown(d, l.id, page)
        site[l.dir + mdPath(d.pathOf, page)] = md
        pkgDocs[l.dir + mdPath(d.pathOf, page)] = md
        full.push(md)
      }
    }
    site[l.dir + 'llms.txt'] = llmsTxt(d, l.id, SITE + l.dir)
    site[l.dir + 'llms-full.txt'] = full.join('\n')
    pkgDocs[l.dir + 'llms.txt'] = llmsTxt(d, l.id, './')
  }
  return { site, pkgDocs, webTypes: webTypes(d), mcp: mcpData(d) }
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isMain) {
  const out = await buildDocs()
  const mcpIndex = process.argv.indexOf('--mcp')
  if (mcpIndex > 0) {
    const dir = path.resolve(process.argv[mcpIndex + 1])
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'zui-docs.json'), JSON.stringify(out.mcp))
    console.log(`${path.relative(process.cwd(), dir)}/zui-docs.json`)
  } else {
    const docsDir = path.join(root, 'docs')
    fs.rmSync(docsDir, { recursive: true, force: true })
    for (const [file, content] of Object.entries(out.pkgDocs)) {
      fs.mkdirSync(path.dirname(path.join(docsDir, file)), { recursive: true })
      fs.writeFileSync(path.join(docsDir, file), content)
    }
    fs.writeFileSync(path.join(root, 'web-types.json'), JSON.stringify(out.webTypes, null, 2) + '\n')
    console.log(`docs/：${Object.keys(out.pkgDocs).length} 个文件；web-types.json：${out.webTypes.contributions.html['vue-components'].length} 个组件`)
  }
}
