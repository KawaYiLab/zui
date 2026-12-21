import { describe, test, expect } from 'vitest'
import { userEvent } from 'vitest/browser'
import { mount, wait, expectNoA11yViolations } from './helpers'
import ButtonDemo from './fixtures/ButtonDemo.vue'

const setup = async (attrs = {}) => {
  const screen = await mount(ButtonDemo, { attrs })
  return { screen, button: screen.getByRole('button', { name: '保存' }) }
}

describe('ZButton', () => {
  test('是原生 button，默认 type="button"', async () => {
    const { button } = await setup()
    expect(button.element().tagName).toBe('BUTTON')
    await expect.element(button).toHaveAttribute('type', 'button')
  })

  test('native-type 可以改成 submit', async () => {
    const { button } = await setup({ nativeType: 'submit' })
    await expect.element(button).toHaveAttribute('type', 'submit')
  })

  test('点击发出 click', async () => {
    const { screen, button } = await setup()
    await button.click()
    await expect.element(screen.getByTestId('clicks')).toHaveTextContent('1')
  })

  test('禁用时是原生 disabled，点不了', async () => {
    const { screen, button } = await setup({ disabled: true })
    await expect.element(button).toBeDisabled()
    button.element().click()
    await expect.element(screen.getByTestId('clicks')).toHaveTextContent('0')
  })

  test('加载中：禁用并带 aria-busy，显示转圈图标', async () => {
    const { button } = await setup({ loading: true })
    await expect.element(button).toBeDisabled()
    await expect.element(button).toHaveAttribute('aria-busy', 'true')
    expect(button.element().querySelector('.z-icon-loading')).not.toBe(null)
  })

  test('只有图标的圆形按钮用 aria-label 作名字，图标不进无障碍树', async () => {
    const { screen } = await setup()
    const search = screen.getByRole('button', { name: '搜索' })
    await expect.element(search).toBeVisible()
    expect(search.element().querySelector('.z-icon').getAttribute('aria-hidden')).toBe('true')
  })

  test('键盘按住空格出现按下态，松开后收起', async () => {
    const { button } = await setup()
    button.element().focus()
    await userEvent.keyboard('{Space>}')
    expect(button.element().classList.contains('z-button--active')).toBe(true)
    await userEvent.keyboard('{/Space}')
    await wait(400)
    expect(button.element().classList.contains('z-button--active')).toBe(false)
  })

  test('各种状态都没有 axe 检出的无障碍问题', async () => {
    await setup({ type: 'primary', icon: 'success' })
    await expectNoA11yViolations()
  })
})
