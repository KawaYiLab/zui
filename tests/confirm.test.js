import { describe, test, expect, afterEach } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { mount, wait, expectNoA11yViolations, active } from './helpers'
import ConfirmDemo from './fixtures/ConfirmDemo.vue'

const open = async (options, extra = {}) => {
  const screen = await mount(ConfirmDemo, { props: { options, ...extra } })
  const opener = screen.getByRole('button', { name: '打开确认框', exact: true })
  await opener.click()
  return { screen, opener }
}
const result = (screen) => screen.getByTestId('result')

afterEach(async () => {
  for (let i = 0; i < 5 && document.querySelector('dialog.z-confirm'); i++) {
    await userEvent.keyboard('{Escape}')
    await wait(400)
  }
})

describe('useConfirm', () => {
  test('默认是横条：模态对话框，名字取主句，点确认得到 true，关掉后从页面移除、焦点还给打开它的按钮', async () => {
    const { screen, opener } = await open({ title: '离开当前页面', message: '尚未保存的内容将会丢失' })
    const dialog = page.getByRole('dialog', { name: '离开当前页面' })
    await expect.element(dialog).toBeVisible()
    expect(dialog.element().matches(':modal')).toBe(true)
    await expect.element(dialog.getByText('尚未保存的内容将会丢失')).toBeVisible()
    expect(active()).toBe(dialog.getByRole('button', { name: '确认', exact: true }).element())
    await dialog.getByRole('button', { name: '确认', exact: true }).click()
    await expect.element(result(screen)).toHaveTextContent('true')
    await expect.element(dialog).not.toBeInTheDocument()
    await wait(300)
    expect(document.querySelector('.z-confirm')).toBe(null)
    expect(active()).toBe(opener.element())
  })

  test('取消、Esc、关闭键都得到 false', async () => {
    const cases = [
      ['band', (dialog) => dialog.getByRole('button', { name: '取消', exact: true }).click()],
      ['band', () => userEvent.keyboard('{Escape}')],
      ['dialog', (dialog) => dialog.getByRole('button', { name: '关闭', exact: true }).click()]
    ]
    for (const [type, act] of cases) {
      const { screen } = await open({ type, title: '提示', message: '确定吗？' })
      const dialog = page.getByRole('dialog', { name: '提示' })
      await expect.element(dialog).toBeVisible()
      await act(dialog)
      await expect.element(result(screen)).toHaveTextContent('false')
      await expect.element(dialog).not.toBeInTheDocument()
      screen.unmount()
      await wait(300)
    }
  })

  test('confirm.close() 关掉还开着的确认框，按取消结算', async () => {
    const { screen } = await open({ title: '提示', message: '确定吗？' }, { closeAfter: 500 })
    const dialog = page.getByRole('dialog', { name: '提示' })
    await expect.element(dialog).toBeVisible()
    await expect.element(result(screen)).toHaveTextContent('false')
    await expect.element(dialog).not.toBeInTheDocument()
  })

  test('传字符串当正文；showCancel: false 只有确认键', async () => {
    const { screen } = await open('当前操作请求过于频繁')
    await expect.element(page.getByText('当前操作请求过于频繁')).toBeVisible()
    await expect.element(page.getByRole('button', { name: '取消', exact: true })).toBeVisible()
    await page.getByRole('button', { name: '确认', exact: true }).click()
    await expect.element(result(screen)).toHaveTextContent('true')
    screen.unmount()
    await wait(300)

    await open({ message: '只能确认', showCancel: false, confirmText: '知道了' })
    await expect.element(page.getByRole('button', { name: '知道了', exact: true })).toBeVisible()
    expect(document.querySelector('.z-confirm .z-modal__cancel')).toBe(null)
  })

  test('横条：没有标题栏，标题是 18px 白色主句、正文是 14px 灰色说明，按钮 174px（348u）', async () => {
    await open({ title: '是否隐藏未拥有的代理人？', message: '隐藏后未拥有的代理人不会出现在列表中' })
    const dialog = page.getByRole('dialog', { name: '是否隐藏未拥有的代理人？' })
    await expect.element(dialog).toBeVisible()
    const root = dialog.element()
    expect(root.classList.contains('is-fullscreen')).toBe(true)
    expect(root.querySelector('.z-modal__title')).toBe(null)
    expect(getComputedStyle(root.querySelector('.z-modal__content')).textAlign).toBe('center')
    const main = getComputedStyle(root.querySelector('.z-confirm__text'))
    const detail = getComputedStyle(root.querySelector('.z-confirm__detail'))
    expect([main.fontSize, main.color]).toEqual(['18px', 'rgb(255, 255, 255)'])
    expect([detail.fontSize, detail.color]).toEqual(['14px', 'rgb(179, 179, 179)'])
    await wait(400)
    expect(root.querySelector('.z-modal__confirm').getBoundingClientRect().width).toBeCloseTo(174, 0)
  })

  test('横条：一行字在横条上沿和按钮上沿之间上下居中', async () => {
    await open({ message: '当前操作请求过于频繁，请稍后再试', showCancel: false })
    const dialog = page.getByRole('dialog', { name: '当前操作请求过于频繁，请稍后再试' })
    await expect.element(dialog).toBeVisible()
    await wait(400)
    const root = dialog.element()
    const wrap = root.querySelector('.z-modal__wrap').getBoundingClientRect()
    const text = root.querySelector('.z-confirm__text').getBoundingClientRect()
    const btn = root.querySelector('.z-modal__confirm').getBoundingClientRect()
    const above = text.top - (wrap.top + 3)
    const below = btn.top - text.bottom
    expect(Math.abs(above - below)).toBeLessThan(2)
  })

  test('弹窗样式：标题在标题栏，按钮 189px（378u），和 z-modal 自带的按钮一样宽', async () => {
    await open({ type: 'dialog', title: '离开当前页面', message: '尚未保存的内容将会丢失' })
    const dialog = page.getByRole('dialog', { name: '离开当前页面' })
    await expect.element(dialog).toBeVisible()
    const root = dialog.element()
    expect(root.classList.contains('is-fullscreen')).toBe(false)
    expect(root.querySelector('.z-modal__title').textContent.trim()).toBe('离开当前页面')
    await wait(400)
    expect(root.querySelector('.z-modal__cancel').getBoundingClientRect().width).toBeCloseTo(189, 0)
    expect(root.querySelector('.z-modal__confirm').getBoundingClientRect().width).toBeCloseTo(189, 0)
  })

  test('危险操作：确认勾变红，焦点默认在取消键上', async () => {
    await open({ title: '确认注销账号', message: '无法恢复', confirmText: '确认注销', danger: true })
    const dialog = page.getByRole('dialog', { name: '确认注销账号' })
    await expect.element(dialog).toBeVisible()
    expect(dialog.element().classList.contains('is-danger')).toBe(true)
    expect(active()).toBe(dialog.getByRole('button', { name: '取消', exact: true }).element())
  })

  test('勾选行：关闭时 onCheck 拿到最终状态，确认和取消都会回调', async () => {
    const { screen } = await open({ type: 'dialog', title: '编队提醒', message: '还有空位', checkbox: '不再提醒' })
    const dialog = page.getByRole('dialog', { name: '编队提醒' })
    const box = dialog.getByRole('checkbox', { name: '不再提醒' })
    await expect.element(box).not.toBeChecked()
    await dialog.getByText('不再提醒').click()
    await expect.element(box).toBeChecked()
    await dialog.getByRole('button', { name: '取消', exact: true }).click()
    await expect.element(result(screen)).toHaveTextContent('false')
    await expect.element(screen.getByTestId('checked')).toHaveTextContent('true')
  })

  test('两种样式都没有无障碍问题', async () => {
    for (const type of ['band', 'dialog']) {
      const { screen } = await open({ type, title: '编队提醒', message: '还有空位', checkbox: '不再提醒' })
      await expect.element(page.getByRole('dialog', { name: '编队提醒' })).toBeVisible()
      await wait(300)
      await expectNoA11yViolations()
      await userEvent.keyboard('{Escape}')
      await expect.element(screen.getByTestId('result')).toHaveTextContent('false')
      screen.unmount()
      await wait(400)
    }
  })
})
