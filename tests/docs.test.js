import { describe, test, expect, afterEach } from 'vitest'
import { render } from 'vitest-browser-vue'
import ZenlessUI from 'zui'
import i18n, { zhCn, en } from '@/locale'
import { pages } from '@/pages'
import DocPage from '@/components/doc-page.vue'
import SourceCode from '@/components/source-code.vue'
import AttributeTable from '@/components/attribute-table.vue'
import SlotTable from '@/components/slot-table.vue'
import EventTable from '@/components/event-table.vue'
import MethodTable from '@/components/method-table.vue'

const demos = import.meta.glob(['../examples/demos/**/*.vue', '!../examples/demos/**/*.snippet.vue'], { eager: true, import: 'default' })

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
