import { describe, test, expect, afterEach, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import ZenlessUI from 'zui'
import i18n, { zhCn, en } from '@/locale'
import { pages } from '@/pages'
import { getDemo } from '@/demos'
import DocPage from '@/components/doc-page.vue'
import SourceCode from '@/components/source-code.vue'
import AttributeTable from '@/components/attribute-table.vue'
import SlotTable from '@/components/slot-table.vue'
import EventTable from '@/components/event-table.vue'
import MethodTable from '@/components/method-table.vue'
import '@/styles/pages.scss'

const demos = import.meta.glob(['../examples/demos/**/*.vue', '!../examples/demos/**/*.snippet.vue', '!../examples/demos/**/*.live.vue'], { eager: true, import: 'default' })

let problems = []
afterEach(() => {
  problems = []
})

const options = (dict, props) => ({
  props,
  global: {
    plugins: [ZenlessUI, [i18n, dict]],
    components: { SourceCode, AttributeTable, SlotTable, EventTable, MethodTable },
    config: {
      warnHandler: (msg) => problems.push(`warn: ${msg}`),
      errorHandler: (err) => problems.push(`error: ${err?.message ?? err}`)
    }
  }
})

describe('示例', () => {
  test.each(Object.keys(demos).map((f) => [f.replace('../examples/demos/', ''), f]))('%s', async (_, file) => {
    const screen = render(demos[file], options(file.endsWith('.en.vue') ? en : zhCn))
    await new Promise((r) => setTimeout(r, 50))
    expect(problems).toEqual([])
    expect(screen.container.innerHTML.length).toBeGreaterThan(0)
  })
})

describe('文档页', () => {
  const cases = Object.keys(pages).flatMap((page) => [[page, 'zh', zhCn], [page, 'en', en]])
  test.each(cases)('%s（%s）', async (page, _, dict) => {
    const screen = render(DocPage, options(dict, { page }))
    await new Promise((r) => setTimeout(r, 50))
    expect(problems).toEqual([])
    const html = screen.container.innerHTML
    const text = screen.container.cloneNode(true)
    text.querySelectorAll('pre, code').forEach((el) => el.remove())
    expect(text.innerHTML).not.toMatch(/\{\{ [\w.-]+ \}\}/)
    for (const b of pages[page]) {
      if (b.type === 'demo') expect(screen.container.querySelectorAll('.component-preview').length).toBeGreaterThan(0)
      if (b.type === 'api') expect(html).toMatch(/(Attributes|Options)/)
    }
  })
})

describe('Card 页的示例显示瀑布流的第一篇帖子', () => {
  const API = '/v1/posts?limit=20'
  const image = (id) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' id='${id}' width='4' height='3'/%3E`
  const texts = (screen, selector) => [...screen.container.querySelectorAll(selector)].map((el) => el.textContent.trim())

  const renderCard = (respond) => {
    vi.stubEnv('VITE_POSTS_API', API)
    const fetch = vi.spyOn(window, 'fetch').mockImplementation(respond)
    const screen = render(DocPage, options(zhCn, { page: 'card' }))
    return { screen, requests: () => fetch.mock.calls.filter(([url]) => url === API).length }
  }

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  test.each([
    ['请求失败', async () => { throw new TypeError('Failed to fetch') }],
    ['接口报错', async () => new Response('', { status: 503 })],
    ['没有帖子', async () => Response.json({ pinned: [], items: [] })]
  ])('%s时显示示例里写死的内容', async (_, respond) => {
    const { screen, requests } = renderCard(respond)
    await expect.poll(requests).toBe(1)
    await new Promise((r) => setTimeout(r, 50))
    expect(texts(screen, '.z-card__title')).toEqual(['[ 情报 ] Zenless UI 发布', '[ 情报 ] Zenless UI 发布'])
    expect(problems).toEqual([])
  })

  test('有置顶时取第一篇置顶，两个示例共用一次请求', async () => {
    const { screen, requests } = renderCard(async () => Response.json({
      pinned: [{
        title: '置顶帖',
        excerpt: '先看这里 ![截图](https://example.com/a.png) 再看[这篇](https://example.com/b)',
        cover: { url: image('original'), thumbUrl: image('w_360'), width: 692, height: 904 },
        author: { name: '铃', avatarUrl: image('avatar') },
        tags: [{ name: '公告' }, { name: '攻略' }, { name: '委托' }, { name: '闲聊' }],
        viewCount: 1200,
        likeCount: 34,
        commentCount: 5
      }],
      items: [{ title: '普通帖' }]
    }))
    await expect.poll(() => texts(screen, '.z-card__title')).toEqual(['置顶帖', '置顶帖'])
    expect(requests()).toBe(1)
    expect(texts(screen, '.z-card__nickname')).toEqual(['铃', '铃'])
    expect(texts(screen, '.z-card__content')).toEqual(['先看这里 再看这篇', '先看这里 再看这篇'])
    const covers = [...screen.container.querySelectorAll('.z-card__image')]
    expect(covers.map((el) => el.getAttribute('src'))).toEqual([image('w_720'), image('w_720')])
    expect(covers[0].style.aspectRatio).toBe('692 / 904')
    expect([...screen.container.querySelectorAll('.z-card')].map((el) => el.offsetWidth)).toEqual([312, 312])
    expect(screen.container.querySelector('.z-card__avatar img').getAttribute('src')).toBe(image('avatar'))
    expect(texts(screen, '.card-tag')).toEqual(['# 公告', '# 攻略', '# 委托'])
    expect(texts(screen, '.card-stats span')).toEqual(['浏览 1200', '点赞 34', '评论 5'])
    expect(problems).toEqual([])
  })

  test('显示给读者的源码不带取帖子的代码', () => {
    for (const lang of ['zh', 'en']) {
      for (const name of ['card/general', 'card/custom']) expect(getDemo(name, lang).source).not.toContain('first-post')
    }
  })
})
