import { describe, test, expect } from 'vitest'
import { userEvent } from 'vitest/browser'
import { mount, expectNoA11yViolations } from './helpers'
import InputDemo from './fixtures/InputDemo.vue'
import FieldsDemo from './fixtures/FieldsDemo.vue'

const type = (el, value, isComposing) => {
  el.value = value
  el.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing }))
}

describe('ZInput', () => {
  test('拼音组合输入时不更新 v-model，上屏后更新一次', async () => {
    const screen = await mount(InputDemo)
    const input = screen.getByRole('textbox', { name: '搜索' }).element()
    input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: '' }))
    type(input, 's', true)
    input.dispatchEvent(new CompositionEvent('compositionupdate', { bubbles: true, data: 's' }))
    type(input, 'sheng', true)
    input.dispatchEvent(new CompositionEvent('compositionupdate', { bubbles: true, data: 'sheng' }))
    await expect.element(screen.getByTestId('value')).toHaveTextContent('')
    expect(input.value).toBe('sheng')
    input.value = '绳'
    input.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '绳' }))
    await expect.element(screen.getByTestId('value')).toHaveTextContent('绳')
    await expect.element(screen.getByTestId('inputs')).toHaveTextContent('绳')
    expect(screen.getByTestId('inputs').element().textContent).toBe('绳')
  })

  test('没有组合输入时照常逐次更新', async () => {
    const screen = await mount(InputDemo)
    const input = screen.getByRole('textbox', { name: '搜索' }).element()
    type(input, 'a', false)
    type(input, 'ab', false)
    await expect.element(screen.getByTestId('value')).toHaveTextContent('ab')
    expect(screen.getByTestId('inputs').element().textContent).toBe('a|ab')
  })

  test('韩文按音节实时上屏，不等组合结束', async () => {
    const screen = await mount(InputDemo)
    const input = screen.getByRole('textbox', { name: '搜索' }).element()
    input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: '' }))
    input.value = '한'
    input.dispatchEvent(new CompositionEvent('compositionupdate', { bubbles: true, data: '한' }))
    input.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true }))
    await expect.element(screen.getByTestId('value')).toHaveTextContent('한')
  })
})

describe('基础样式', () => {
  test('重置只作用于 zui 的类名，不清掉 z-10 这类层级工具类元素的边距', async () => {
    await mount(InputDemo)
    const utility = document.createElement('p')
    utility.className = 'z-10'
    const own = document.createElement('p')
    own.className = 'z-card__body'
    document.body.append(utility, own)
    expect(getComputedStyle(utility).marginTop).not.toBe('0px')
    expect(getComputedStyle(own).marginTop).toBe('0px')
    utility.remove()
    own.remove()
  })
})

describe('ZInput 和表单控件', () => {
  test('表单项的标签关联到输入框；清空键清掉内容并发出 clear 和 change', async () => {
    const screen = await mount(FieldsDemo)
    const input = screen.getByRole('textbox', { name: '昵称' })
    await expect.element(input).toHaveValue('邦布')
    await input.hover()
    await screen.getByRole('button', { name: '清空' }).click()
    await expect.element(input).toHaveValue('')
    await expect.element(screen.getByTestId('nickname')).toHaveTextContent('')
    await expect.element(screen.getByTestId('log')).toHaveTextContent('change:|clear')
  })

  test('密码框：切换键带 aria-pressed，切换后能看到明文', async () => {
    const screen = await mount(FieldsDemo)
    const field = screen.getByLabelText('密码', { exact: true })
    await field.click()
    await userEvent.keyboard('abc')
    expect(field.element().getAttribute('type')).toBe('password')
    const toggle = screen.getByRole('button', { name: '显示密码' })
    await expect.element(toggle).toHaveAttribute('aria-pressed', 'false')
    await toggle.click()
    expect(field.element().getAttribute('type')).toBe('text')
  })

  test('ZTextarea：v-model 和 input 事件照常工作，传 type 也还是多行框', async () => {
    const screen = await mount(FieldsDemo)
    const textarea = screen.getByRole('textbox', { name: '签名' })
    expect(textarea.element().tagName).toBe('TEXTAREA')
    expect(textarea.element().getAttribute('rows')).toBe('4')
    await textarea.click()
    await userEvent.keyboard('hi')
    await expect.element(screen.getByTestId('bio')).toHaveTextContent('hi')
    await expect.element(screen.getByTestId('log')).toHaveTextContent('textarea:h|textarea:hi')
  })

  test('ZCheckbox、ZCheckboxGroup：v-model 和 change 照常工作', async () => {
    const screen = await mount(FieldsDemo)
    await screen.getByText('同意条款').click()
    await expect.element(screen.getByTestId('agree')).toHaveTextContent('true')
    await expect.element(screen.getByRole('checkbox', { name: '同意条款' })).toBeChecked()
    await screen.getByText('乙').click()
    await expect.element(screen.getByTestId('tags')).toHaveTextContent('a,b')
    await expect.element(screen.getByTestId('log')).toHaveTextContent('agree:true|tags:a,b')
  })

  test('没有 axe 检出的无障碍问题', async () => {
    await mount(FieldsDemo)
    await expectNoA11yViolations()
  })
})
