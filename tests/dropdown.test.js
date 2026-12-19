import { describe, test, expect } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { mount, wait, expectNoA11yViolations, active } from './helpers'
import DropdownDemo from './fixtures/DropdownDemo.vue'

const setup = async () => {
  const screen = await mount(DropdownDemo)
  const trigger = screen.getByRole('button', { name: 'More' })
  return { screen, trigger }
}
const menu = () => page.getByRole('menu').first()
const isPopoverOpen = (el) => el.matches(':popover-open')

describe('ZDropdown', () => {
  test('触发器标明有菜单，点开后 aria-expanded 跟着变，面板在浏览器顶层', async () => {
    const { trigger } = await setup()
    await expect.element(trigger).toHaveAttribute('aria-haspopup', 'menu')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await trigger.click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect.element(menu()).toBeVisible()
    expect(isPopoverOpen(menu().element())).toBe(true)
    await expect.element(trigger).toHaveAttribute('aria-controls', menu().element().id)
  })

  test('键盘：回车打开并聚焦第一项，方向键跳过禁用项，回车选中后焦点回到触发器', async () => {
    const { screen, trigger } = await setup()
    trigger.element().focus()
    await userEvent.keyboard('{Enter}')
    await expect.element(menu()).toBeVisible()
    await expect.element(page.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(page.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect.element(page.getByRole('menuitem', { name: 'Archive' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(screen.getByTestId('last')).toHaveTextContent('archive')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(trigger).toHaveFocus()
  })

  test('按字跳转：打字跳到以它开头的项，禁用项跳过，同一个字连按轮换', async () => {
    const { trigger } = await setup()
    trigger.element().focus()
    await userEvent.keyboard('{Enter}')
    await expect.element(menu()).toBeVisible()
    await userEvent.keyboard('a')
    await expect.element(page.getByRole('menuitem', { name: 'Archive' })).toHaveFocus()
    await wait(800)
    await userEvent.keyboard('d')
    await expect.element(page.getByRole('menuitem', { name: 'Duplicate' })).toHaveFocus()
    await wait(800)
    await userEvent.keyboard('e')
    await expect.element(page.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
  })

  test('Esc 收起，焦点回到触发器；点外面也会收起', async () => {
    const { trigger } = await setup()
    trigger.element().focus()
    await userEvent.keyboard('{Enter}')
    await expect.element(menu()).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(trigger).toHaveFocus()
    await trigger.click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(document.body, { position: { x: 1200, y: 700 } })
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  test('在 overflow: hidden 的容器里，面板也完整显示在触发器下方', async () => {
    const { screen } = await setup()
    const trigger = screen.getByRole('button', { name: 'Clipped' })
    await trigger.click()
    const panel = page.getByRole('menu')
    await expect.element(panel).toBeVisible()
    await wait(300)
    const t = trigger.element().getBoundingClientRect()
    const p = panel.element().getBoundingClientRect()
    const clip = document.querySelector('.clip').getBoundingClientRect()
    expect(p.top).toBeGreaterThanOrEqual(t.bottom)
    expect(p.bottom).toBeGreaterThan(clip.bottom)
    const last = page.getByRole('menuitem', { name: 'Three' }).element().getBoundingClientRect()
    const hit = document.elementFromPoint(last.left + last.width / 2, last.top + last.height / 2)
    expect(hit?.closest('.z-dropdown-item')?.textContent.trim()).toBe('Three')
  })

  test('展开状态没有 axe 检出的无障碍问题', async () => {
    const { trigger } = await setup()
    await trigger.click()
    await expect.element(menu()).toBeVisible()
    await wait(300)
    await expectNoA11yViolations()
  })
})
