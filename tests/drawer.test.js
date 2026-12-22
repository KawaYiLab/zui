import { describe, test, expect } from 'vitest'
import { page } from 'vitest/browser'
import { mount, wait } from './helpers'
import DrawerDemo from './fixtures/DrawerDemo.vue'

const rect = (selector) => document.querySelector(selector).getBoundingClientRect()

const openDrawer = async (attrs) => {
  await mount(DrawerDemo, { attrs })
  await expect.element(page.getByRole('dialog', { name: '筛选' })).toBeVisible()
  await wait(400)
  return {
    wrap: rect('.z-modal__wrap'),
    footer: rect('.z-modal__footer'),
    cancel: rect('.z-modal__cancel'),
    confirm: rect('.z-modal__confirm')
  }
}

describe('ZDrawer 底栏', () => {
  test.each([
    ['默认宽度', {}],
    ['整屏宽', { fullscreen: true }]
  ])('%s：底栏和抽屉一样宽，双钮等宽居中', async (_, attrs) => {
    const { wrap, footer, cancel, confirm } = await openDrawer({ showCancel: true, ...attrs })
    expect(footer.width).toBeCloseTo(wrap.width - 3, 0)
    expect(cancel.width).toBeCloseTo(confirm.width, 1)
    expect(cancel.left - footer.left).toBeCloseTo(footer.right - confirm.right, 0)
  })

  test('长文案撑开按钮，文字不溢出', async () => {
    const { footer, confirm } = await openDrawer({ showCancel: true, fullscreen: true, confirmText: '保存这组筛选条件并应用到全部列表' })
    const button = document.querySelector('.z-modal__confirm')
    expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth)
    expect(confirm.right).toBeLessThanOrEqual(footer.right)
  })
})
