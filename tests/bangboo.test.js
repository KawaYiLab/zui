import { describe, test, expect } from 'vitest'
import { mount, frame, expectNoA11yViolations } from './helpers'
import { ZBangboo, ZNowLoading, locale } from 'zui'
import ZenlessUI from 'zui'

const $ = (selector) => document.querySelector(selector)
const box = (selector) => {
  const { width, height } = $(selector).getBoundingClientRect()
  return [Math.round(width), Math.round(height)]
}
const duration = (selector) => Math.round($(selector).getAnimations()[0].effect.getTiming().duration)

describe('ZBangboo', () => {
  test('默认高 80px，宽按帧图比例；数字和 CSS 长度都能写', async () => {
    const screen = await mount(ZBangboo)
    expect(box('.z-bangboo')).toEqual([64, 80])
    await screen.rerender({ size: 40 })
    expect(box('.z-bangboo')).toEqual([32, 40])
    await screen.rerender({ size: '10em' })
    expect(box('.z-bangboo')[1]).toBe(160)
  })

  test('不传 size 时能在样式里用 --z-bangboo-size 改大小', async () => {
    await mount(ZBangboo, { attrs: { style: '--z-bangboo-size: 30px' } })
    expect(box('.z-bangboo')[1]).toBe(30)
  })

  test('一圈 29 帧 483ms，speed 是倍数', async () => {
    const screen = await mount(ZBangboo)
    await frame()
    expect(duration('.z-bangboo__strip')).toBe(483)
    await screen.rerender({ speed: 0.5 })
    await frame()
    expect(duration('.z-bangboo__strip')).toBe(967)
  })

  test('深色底的白色版是帧图反色，浅色底的黑色版用原图', async () => {
    const screen = await mount(ZBangboo)
    expect(getComputedStyle($('.z-bangboo')).filter).toBe('invert(1)')
    await screen.rerender({ color: 'black' })
    expect(getComputedStyle($('.z-bangboo')).filter).toBe('none')
  })

  test('没有 label 时读屏软件跳过，有 label 时当图片读', async () => {
    const screen = await mount(ZBangboo)
    expect($('.z-bangboo').getAttribute('aria-hidden')).toBe('true')
    expect($('.z-bangboo').hasAttribute('role')).toBe(false)
    await screen.rerender({ label: '加载中' })
    expect($('.z-bangboo').hasAttribute('aria-hidden')).toBe(false)
    expect($('.z-bangboo').getAttribute('role')).toBe('img')
    expect($('.z-bangboo').getAttribute('aria-label')).toBe('加载中')
    await expectNoA11yViolations()
  })
})

describe('ZNowLoading', () => {
  test('文字在邦布左边，两者按同一比例缩放', async () => {
    const screen = await mount(ZNowLoading, { props: { size: 114.34 } })
    expect(box('.z-now-loading')).toEqual([381, 114])
    expect(box('.z-now-loading .z-bangboo')).toEqual([90, 113])
    expect($('.z-now-loading .z-bangboo').getBoundingClientRect().left)
      .toBeGreaterThan($('.z-now-loading').getBoundingClientRect().left + 281)
    await screen.rerender({ size: 57.17 })
    expect(box('.z-now-loading .z-bangboo')).toEqual([45, 57])
  })

  test('文字和邦布同一周期，speed 对两个都起作用', async () => {
    await mount(ZNowLoading, { props: { speed: 0.5 } })
    await frame()
    expect(duration('.z-now-loading__text')).toBe(967)
    expect(duration('.z-bangboo__strip')).toBe(967)
  })

  test('bangboo 为 false 时只有文字，高度就是字的高度', async () => {
    await mount(ZNowLoading, { props: { bangboo: false, size: 70.77 } })
    expect($('.z-bangboo')).toBeNull()
    expect(box('.z-now-loading')).toEqual([282, 71])
  })

  test('读屏文字跟着语言包，也能自己传', async () => {
    const screen = await mount(ZNowLoading)
    expect($('.z-now-loading').getAttribute('role')).toBe('status')
    expect($('.z-now-loading').getAttribute('aria-label')).toBe('加载中')
    await screen.rerender({ label: '正在进入绳网' })
    expect($('.z-now-loading').getAttribute('aria-label')).toBe('正在进入绳网')
    await expectNoA11yViolations()
    await screen.unmount()
    await mount(ZNowLoading, { global: { plugins: [[ZenlessUI, { locale: locale.en }]] } })
    expect($('.z-now-loading').getAttribute('aria-label')).toBe('Loading')
  })
})
