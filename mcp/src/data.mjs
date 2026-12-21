import fs from 'node:fs'

export function loadData(file = new URL('../data/zui-docs.json', import.meta.url)) {
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

export function findEntry(data, name) {
  const q = String(name).trim()
  const all = [...data.components, ...data.functions]
  const n = norm(q.replace(/^z-?/i, ''))
  return (
    all.find((e) => e.name === q || e.tag === q) ||
    all.find((e) => norm(e.name.replace(/^Z/, '')) === n || (e.tag && norm(kebab(e.tag).replace(/^z-/, '')) === n)) ||
    all.find((e) => Object.values(e.title).some((t) => t && (t === q || t.split(' ').includes(q))))
  )
}

export function closest(candidates, name, max = 3) {
  const d = (a, b) => {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
    for (let j = 1; j <= b.length; j++) dp[0][j] = j
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    return dp[a.length][b.length]
  }
  const scored = candidates.map((c) => [c, d(c, name)]).sort((a, b) => a[1] - b[1])
  return scored.filter(([, s]) => s <= max).map(([c]) => c)
}
