const components = import.meta.glob(['./demos/**/*.vue', '!./demos/**/*.snippet.vue'], { eager: true, import: 'default' })
const sources = import.meta.glob(['./demos/**/*', '!./demos/**/*.live.vue'], { eager: true, query: '?raw', import: 'default' })

const pick = (table, base, ext, lang) => {
  const en = `./demos/${base}.en${ext}`
  return lang === 'en' && en in table ? en : `./demos/${base}${ext}`
}

export function getDemo(name, lang) {
  const key = pick(components, name, '.vue', lang)
  return { component: components[key], live: components[`./demos/${name}.live.vue`], source: sources[key] }
}

export function getSnippet(name, lang) {
  const prefix = (l) => `./demos/${name}${l}.snippet.`
  const key =
    (lang === 'en' && Object.keys(sources).find((k) => k.startsWith(prefix('.en')))) ||
    Object.keys(sources).find((k) => k.startsWith(prefix('')))
  return key ? sources[key] : ''
}
