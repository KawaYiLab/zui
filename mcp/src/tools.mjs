import { findEntry } from './data.mjs'
export { validateUsage } from './validate.mjs'

const pick = (obj, lang) => obj?.[lang] ?? obj?.zh ?? ''
const notFound = (data, name, lang) => {
  const names = [...data.components, ...data.functions].map((e) => e.name).join(', ')
  return lang === 'en' ? `No component or function named "${name}". Available: ${names}` : `没有叫「${name}」的组件或函数。可用的有：${names}`
}

export function listComponents(data, { lang = 'zh' } = {}) {
  const rows = [...data.components, ...data.functions].map((e) => {
    const page = e.page ? pick(e.title, lang) : ''
    return { name: e.name, tag: e.tag ?? null, page: e.page, title: page }
  })
  const text = rows
    .map((r) => `- ${r.tag ? `<${r.tag}> ` : ''}${r.name}${r.title ? `：${r.title}` : ''}`)
    .join('\n')
  const head = lang === 'en'
    ? `zui ${data.version}: ${rows.length} components and functions. Register with app.use(Zui) and import '@kawayilab/zui/style.css'.`
    : `zui ${data.version}：${rows.length} 个组件和函数。app.use(Zui) 注册，并引入 '@kawayilab/zui/style.css'。`
  return { text: `${head}\n\n${text}`, data: rows }
}

export function getComponent(data, { name, lang = 'zh' }) {
  const e = findEntry(data, name)
  if (!e) return { text: notFound(data, name, lang), isError: true }
  if (!e.page) {
    const api = pick(e.api, lang)
    const lines = [`# ${e.name}`, '', '| prop | type | default |', '| --- | --- | --- |', ...api.attributes.map((a) => `| ${a.name} | ${a.type} | ${a.default} |`)]
    return { text: lines.join('\n'), data: api }
  }
  return { text: data.pages[lang]?.[e.page] ?? data.pages.zh[e.page], data: pick(e.api, lang) }
}

export function getExample(data, { component, query, lang = 'zh' }) {
  const e = findEntry(data, component)
  if (!e) return { text: notFound(data, component, lang), isError: true }
  const all = e.examples ?? []
  if (!all.length) return { text: lang === 'en' ? `${e.name} has no examples of its own; see get_component.` : `${e.name} 没有单独的示例，见 get_component。` }
  const q = query?.trim().toLowerCase()
  const hits = q
    ? all.filter((x) => [pick(x.title, lang), x.name, pick(x.code, lang)].some((s) => s.toLowerCase().includes(q)))
    : all
  if (!hits.length) {
    const titles = all.map((x) => `- ${x.name.split('/')[1]}：${pick(x.title, lang)}`).join('\n')
    return { text: (lang === 'en' ? `No example matches "${query}". Examples of ${e.name}:\n` : `没有和「${query}」相关的示例。${e.name} 的示例有：\n`) + titles }
  }
  const text = hits.map((x) => `## ${pick(x.title, lang)}\n\n\`\`\`vue\n${pick(x.code, lang).trimEnd()}\n\`\`\``).join('\n\n')
  return { text, data: hits.map((x) => ({ name: x.name, title: pick(x.title, lang), code: pick(x.code, lang) })) }
}

export function getThemeTokens(data, { filter, lang = 'zh' } = {}) {
  const f = filter?.trim().toLowerCase()
  const tokens = f ? data.tokens.filter((t) => t.name.includes(f)) : data.tokens
  const head = lang === 'en'
    ? 'Override on :root (or any ancestor) to restyle at runtime. Defaults are declared on :where(:root), so a plain :root rule wins.'
    : '在 :root（或任意祖先元素）上改值就能在运行时换色。默认值写在 :where(:root) 上，直接写 :root 就能覆盖。'
  return { text: `${head}\n\n${tokens.map((t) => `${t.name}: ${t.value};`).join('\n')}`, data: tokens }
}
