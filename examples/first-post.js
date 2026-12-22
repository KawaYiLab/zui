import { onMounted, ref } from 'vue'

const toAspect = (width, height) => {
  const ratio = width > 0 && height > 0 ? width / height : 0
  if (!ratio || ratio >= Math.sqrt(700 / 440)) return 'short'
  if (ratio <= Math.sqrt(692 / 904)) return 'long'
  return 'middle'
}

const toExcerpt = (raw) => (raw || '')
  .replace(/!\[[^\]]*\]\([^)]*\)?/g, '')
  .replace(/\[([^\]]*)\]\([^)]*\)?/g, '$1')
  .replace(/\s+/g, ' ')
  .trim()

const clip = (text, max = 100) => {
  let width = 0
  let out = ''
  for (const char of text) {
    width += char.codePointAt(0) > 0x2e7f ? 2 : 1
    if (width > max) return `${out}…`
    out += char
  }
  return out
}

const toPost = ({ cover, author, title, excerpt, tags, viewCount, likeCount, commentCount }) => ({
  cover: cover?.thumbUrl ? cover.thumbUrl.replace('w_360', 'w_720') : cover?.url,
  avatar: author?.anonymous ? undefined : author?.avatarUrl,
  author: author?.name,
  title,
  excerpt: clip(toExcerpt(excerpt)),
  aspect: cover ? toAspect(cover.width, cover.height) : undefined,
  tags: (tags || []).map((tag) => tag.name).slice(0, 3),
  views: viewCount ?? 0,
  likes: likeCount ?? 0,
  comments: commentCount ?? 0
})

const post = ref(null)
let request = null

async function load(url) {
  try {
    const res = await fetch(url)
    if (!res.ok) return
    const { pinned, items } = await res.json()
    const first = pinned?.[0] ?? items?.[0]
    if (first) post.value = toPost(first)
  } catch {
  } finally {
    request = null
  }
}

export function useFirstPost() {
  onMounted(() => {
    const url = import.meta.env.VITE_POSTS_API
    if (url && !post.value) request ??= load(url)
  })
  return post
}

const toLiteral = (value) => {
  if (Array.isArray(value)) return `[${value.map(toLiteral).join(', ')}]`
  if (typeof value !== 'string') return String(value)
  const body = JSON.stringify(value).slice(1, -1)
    .replace(/\\"/g, '"')
    .replace(/'/g, "\\'")
    .replace(/<\/(?=script)/gi, '<\\/')
  return `'${body}'`
}

export function withPost(source, post) {
  return source.replace(/const post = \{\n([\s\S]*?)\n\}/, (_, body) => {
    const keys = [...body.matchAll(/^ {2}(\w+):/gm)].map((match) => match[1])
    const lines = keys.filter((key) => post[key] != null).map((key) => `  ${key}: ${toLiteral(post[key])}`)
    return `const post = {\n${lines.join(',\n')}\n}`
  })
}
