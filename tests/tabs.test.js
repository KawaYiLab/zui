import { describe, test, expect } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { mount, expectNoA11yViolations } from './helpers'
import TabsDemo from './fixtures/TabsDemo.vue'

const tab = (name) => page.getByRole('tab', { name })

describe('ZTabs', () => {
  test('tablist / tab / tabpanel 互相关联，只有选中项能 Tab 到', async () => {
    await mount(TabsDemo)
    await expect.element(page.getByRole('tablist')).toBeVisible()
    await expect.element(tab('资料')).toHaveAttribute('aria-selected', 'true')
    await expect.element(tab('帖子')).toHaveAttribute('aria-selected', 'false')
    await expect.element(tab('资料')).toHaveAttribute('tabindex', '0')
    await expect.element(tab('帖子')).toHaveAttribute('tabindex', '-1')
    const panel = page.getByRole('tabpanel', { name: '资料' })
    await expect.element(panel).toBeVisible()
    await expect.element(panel).toHaveTextContent('资料内容')
    expect(tab('资料').element().getAttribute('aria-controls')).toBe(panel.element().id)
  })

  test('左右方向键切换并选中，跳过禁用项，Home / End 到首尾', async () => {
    const screen = await mount(TabsDemo)
    tab('资料').element().focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(tab('帖子')).toHaveFocus()
    await expect.element(screen.getByTestId('tab')).toHaveTextContent('posts')
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(tab('点赞')).toHaveFocus()
    await expect.element(page.getByRole('tabpanel', { name: '点赞' })).toBeVisible()
    await userEvent.keyboard('{Home}')
    await expect.element(tab('资料')).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect.element(tab('点赞')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(tab('资料')).toHaveFocus()
  })

  test('点禁用的标签不会切换', async () => {
    const screen = await mount(TabsDemo)
    await tab('已锁定').click({ force: true })
    await expect.element(screen.getByTestId('tab')).toHaveTextContent('info')
    await expect.element(tab('已锁定')).toHaveAttribute('aria-disabled', 'true')
  })

  test('没有 axe 检出的无障碍问题', async () => {
    await mount(TabsDemo)
    await expectNoA11yViolations()
  })
})
