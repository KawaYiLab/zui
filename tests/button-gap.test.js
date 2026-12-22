import { describe, test, expect } from 'vitest'
import { mount } from './helpers'
import ButtonGapDemo from './fixtures/ButtonGapDemo.vue'

const margin = (container) => {
  const second = container.querySelectorAll(':scope > .z-button')[1]
  return getComputedStyle(second).marginLeft
}

describe('相邻按钮的间距', () => {
  test('直接放：不叠加按钮自带的外边距', async () => {
    await mount(ButtonGapDemo)
    expect(margin(document.querySelector('.z-form-item__content'))).toBe('0px')
    expect(margin(document.querySelector('.z-collapse-item__extra'))).toBe('0px')
  })

  test('包一层：保留按钮自带的 10px', async () => {
    const screen = await mount(ButtonGapDemo)
    expect(margin(screen.getByTestId('form-nested').element())).toBe('10px')
    expect(margin(screen.getByTestId('extra-nested').element())).toBe('10px')
  })
})
