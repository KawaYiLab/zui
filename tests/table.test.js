import { describe, test, expect, afterEach } from 'vitest'
import { mount, frame, wait, expectNoA11yViolations } from './helpers'
import TableDemo from './fixtures/TableDemo.vue'

const root = () => document.querySelector('.z-table')
const headers = () => [...document.querySelectorAll('.z-table__header > .z-table__cell')]
const rect = (el) => el.getBoundingClientRect()
const isUncovered = (el) => {
  const r = rect(el)
  return el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
}
const scrollPage = async (y) => {
  window.scrollTo(0, y)
  await frame()
}
const scrollTable = async (y) => {
  document.querySelector('.z-table .z-scrollbar__wrap').scrollTop = y
  await wait(50)
}

afterEach(() => {
  window.scrollTo(0, 0)
})

describe('ZTable 默认', () => {
  test('不加滚动层，表头跟着页面滚走', async () => {
    await mount(TableDemo)
    expect(root().querySelector('.z-scrollbar')).toBeNull()
    expect(root().firstElementChild.tagName).toBe('TABLE')
    expect(getComputedStyle(root()).overflow).toBe('hidden')
    await scrollPage(500)
    expect(rect(headers()[0]).bottom).toBeLessThan(0)
  })
})

describe('ZTable sticky', () => {
  test('页面滚动时表头停在顶部，外框的上边线留在表头上面', async () => {
    await mount(TableDemo, { props: { sticky: true } })
    expect(rect(headers()[0]).top).toBe(103)
    await scrollPage(500)
    expect(rect(root()).top).toBe(-400)
    for (const th of headers()) {
      expect(rect(th).top).toBe(3)
      expect(isUncovered(th)).toBe(true)
    }
  })

  test('数字和纯数字的字符串按 px 离开顶部，也能写 CSS 长度', async () => {
    const screen = await mount(TableDemo, { props: { sticky: 60 } })
    await scrollPage(500)
    expect(rect(headers()[0]).top).toBe(63)
    await screen.rerender({ sticky: '40' })
    expect(rect(headers()[0]).top).toBe(43)
    await screen.rerender({ sticky: '10vh' })
    expect(rect(headers()[0]).top).toBeCloseTo(window.innerHeight / 10 + 3, 0)
    await screen.rerender({ sticky: false })
    expect(rect(headers()[0]).bottom).toBeLessThan(0)
  })

  test('没有外框时贴着顶部', async () => {
    await mount(TableDemo, { props: { sticky: true, border: false } })
    await scrollPage(500)
    expect(rect(headers()[0]).top).toBe(0)
    expect(isUncovered(headers()[2])).toBe(true)
  })

  test('滚过表格末尾，表头跟着表格离开', async () => {
    await mount(TableDemo, { props: { sticky: true } })
    await scrollPage(rect(root()).bottom + 50)
    expect(rect(headers()[0]).bottom).toBeLessThan(0)
  })
})

describe('ZTable max-height', () => {
  test('超出后在表格内滚动，表头停在表格顶部，滚动条不挡最后一列', async () => {
    await mount(TableDemo, { props: { maxHeight: 300 } })
    await wait(50)
    expect(rect(root()).height).toBe(300)
    await scrollTable(400)
    for (const th of headers()) {
      expect(rect(th).top).toBe(103)
      expect(isUncovered(th)).toBe(true)
    }
    const bar = document.querySelector('.z-table .z-scrollbar__vertical')
    expect(bar.checkVisibility()).toBe(true)
    expect(rect(headers()[2]).right).toBeLessThanOrEqual(rect(bar).left)
  })

  test('内容没超出时按内容高度，不出滚动条', async () => {
    await mount(TableDemo, { props: { maxHeight: '300', rows: 2 } })
    await wait(50)
    expect(rect(root()).height).toBeLessThan(200)
    expect(document.querySelector('.z-table .z-scrollbar__vertical').checkVisibility()).toBe(false)
    expect(rect(headers()[2]).right).toBe(rect(root()).right - 3)
  })

  test('没有数据时表头还在', async () => {
    await mount(TableDemo, { props: { maxHeight: 300, rows: 0 } })
    expect(headers()).toHaveLength(3)
    expect(root().querySelector('.empty')).not.toBeNull()
  })

  test('没有 axe 检出的无障碍问题', async () => {
    await mount(TableDemo, { props: { maxHeight: 300 } })
    await wait(50)
    await expectNoA11yViolations()
  })
})
