import { describe, test, expect } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { mount, wait, expectNoA11yViolations } from './helpers'
import SelectDemo from './fixtures/SelectDemo.vue'

const setup = async (props = {}) => {
  const screen = await mount(SelectDemo, { props })
  const combo = screen.getByRole('combobox', { name: '城市' })
  return { screen, combo }
}
const listbox = () => page.getByRole('listbox')
const option = (name) => page.getByRole('option', { name })

describe('ZSelect', () => {
  test('输入框是带标签的 combobox，展开的是 listbox，选中项 aria-selected', async () => {
    const { screen, combo } = await setup()
    await expect.element(combo).toHaveAttribute('aria-expanded', 'false')
    await combo.click()
    await expect.element(listbox()).toBeVisible()
    await expect.element(combo).toHaveAttribute('aria-expanded', 'true')
    await option('Beijing').click()
    await expect.element(screen.getByTestId('value')).toHaveTextContent('bj')
    await expect.element(combo).toHaveValue('Beijing')
    await combo.click()
    await expect.element(option('Beijing')).toHaveAttribute('aria-selected', 'true')
    await expect.element(option('Shanghai')).toHaveAttribute('aria-selected', 'false')
  })

  test('键盘：方向键展开并移动，跳过禁用项，回车选中', async () => {
    const { screen, combo } = await setup()
    combo.element().focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(option('Shanghai')).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    await expect.element(option('Chongqing')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(screen.getByTestId('value')).toHaveTextContent('cq')
    await expect.element(combo).toHaveFocus()
  })

  test('按字跳转：聚焦着打字会展开并跳到匹配项，拼几个字逐步收窄', async () => {
    const { screen, combo } = await setup()
    combo.element().focus()
    await userEvent.keyboard('b')
    await expect.element(listbox()).toBeVisible()
    await expect.element(option('Beijing')).toHaveFocus()
    await wait(800)
    await userEvent.keyboard('she')
    await expect.element(option('Shenzhen')).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(screen.getByTestId('value')).toHaveTextContent('sz')
  })

  test('搜索模式：输入筛选，焦点留在输入框，aria-activedescendant 指向标出的项', async () => {
    const { screen, combo } = await setup({ filterable: true })
    await combo.click()
    await expect.element(listbox()).toBeVisible()
    await userEvent.keyboard('ch')
    await expect.element(combo).toHaveFocus()
    await expect.element(option('Chongqing')).toBeVisible()
    await expect.element(option('Shanghai')).not.toBeInTheDocument()
    const id = combo.element().getAttribute('aria-activedescendant')
    expect(id).toBe(option('Chongqing').element().id)
    await userEvent.keyboard('{Enter}')
    await expect.element(screen.getByTestId('value')).toHaveTextContent('cq')
    await expect.element(combo).toHaveValue('Chongqing')
  })

  test('搜索模式：收起着直接打字，第一个字也进搜索框', async () => {
    const { combo } = await setup({ filterable: true })
    combo.element().focus()
    await userEvent.keyboard('ch')
    await expect.element(listbox()).toBeVisible()
    await expect.element(combo).toHaveValue('ch')
    await expect.element(combo).toHaveFocus()
    await expect.element(option('Chongqing')).toBeVisible()
    await expect.element(option('Shanghai')).not.toBeInTheDocument()
    expect(combo.element().getAttribute('aria-activedescendant')).toBe(option('Chongqing').element().id)
  })

  test('搜索模式：搜不到时显示提示，Esc 收起并恢复显示选中项', async () => {
    const { combo } = await setup({ filterable: true })
    await combo.click()
    await option('Beijing').click()
    await combo.click()
    await expect.element(combo).toHaveAttribute('placeholder', 'Beijing')
    await userEvent.keyboard('xyz')
    await expect.element(page.getByText('无匹配数据')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(combo).toHaveAttribute('aria-expanded', 'false')
    await expect.element(combo).toHaveValue('Beijing')
  })

  test('原生表单提交的是选项的值，不是显示文字', async () => {
    const { screen, combo } = await setup({ name: 'city' })
    await combo.click()
    await option('Beijing').click()
    await expect.element(screen.getByTestId('value')).toHaveTextContent('bj')
    await expect.element(combo).toHaveValue('Beijing')
    expect(combo.element().hasAttribute('name')).toBe(false)
    const fields = document.querySelectorAll('input[name="city"]')
    expect(fields.length).toBe(1)
    expect(fields[0].value).toBe('bj')
  })

  test('展开状态没有 axe 检出的无障碍问题', async () => {
    const { combo } = await setup()
    await combo.click()
    await expect.element(listbox()).toBeVisible()
    await wait(300)
    await expectNoA11yViolations()
  })

  test('搜索模式展开并筛选时没有 axe 检出的无障碍问题', async () => {
    const { combo } = await setup({ filterable: true })
    await combo.click()
    await userEvent.keyboard('s')
    await wait(300)
    await expectNoA11yViolations()
  })
})
