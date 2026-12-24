import { describe, test, expect, afterEach, vi } from 'vitest'
import { cdp } from 'vitest/browser'
import { mount, wait, frame, expectNoA11yViolations } from './helpers'
import { ZFairy } from 'zui'

const $ = (selector) => document.querySelector(selector)
const size = () => {
  const { width, height } = $('.z-fairy').getBoundingClientRect()
  return [Math.round(width), Math.round(height)]
}
const shaking = () => !!$('.z-fairy filter') || document.querySelectorAll('.z-fairy use').length === 5
const reduceMotion = (value) => cdp().send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value }] })

afterEach(async () => {
  vi.useRealTimers()
  await reduceMotion('')
})

describe('ZFairy', () => {
  test('默认 160px 见方；数字和 CSS 长度都能写，不传时能用 --z-fairy-size', async () => {
    const screen = await mount(ZFairy)
    expect(size()).toEqual([160, 160])
    await screen.rerender({ size: 48 })
    expect(size()).toEqual([48, 48])
    await screen.rerender({ size: '10em' })
    expect(size()).toEqual([160, 160])
    await screen.unmount()
    await mount(ZFairy, { attrs: { style: '--z-fairy-size: 30px' } })
    expect(size()).toEqual([30, 30])
  })

  test('思考和安慰时有上眼皮，平常没有；换神情时画面抖动一下再恢复', async () => {
    const screen = await mount(ZFairy)
    expect($('.z-fairy__lid')).toBeNull()
    const shapes = []
    for (const state of ['thinking', 'comforting']) {
      await screen.rerender({ state })
      expect(shaking()).toBe(true)
      shapes.push($('.z-fairy__lid').getAttribute('d'))
      await wait(500)
      expect(shaking()).toBe(false)
      expect($('.z-fairy__signal').getAttribute('style') || '').toBe('')
    }
    expect(shapes[0]).not.toBe(shapes[1])
    await screen.rerender({ state: 'normal' })
    expect($('.z-fairy__lid')).toBeNull()
  })

  test('切成五条以后，眼睫从停下的角度接着转', async () => {
    const screen = await mount(ZFairy)
    const lashes = $('.z-fairy__lashes')
    const angle = () => {
      const { a, b } = new DOMMatrix(getComputedStyle(lashes).transform)
      return (Math.atan2(b, a) * 180 / Math.PI + 360) % 360
    }
    lashes.getAnimations()[0].currentTime = 5000
    expect(angle()).toBeCloseTo(120, 0)
    await screen.rerender({ state: 'thinking' })
    await wait(500)
    expect(angle()).toBeGreaterThan(120)
    expect(angle()).toBeLessThan(150)
  })

  test('同一页放多个时 id 不重复，引用的 id 都在自己里面', async () => {
    await mount({
      components: { ZFairy },
      template: '<z-fairy /><z-fairy state="thinking" /><z-fairy state="comforting" />'
    })
    const ids = [...document.querySelectorAll('.z-fairy [id]')].map((el) => el.id)
    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
    for (const fairy of document.querySelectorAll('.z-fairy')) {
      const refs = [...fairy.innerHTML.matchAll(/url\((?:&quot;|["'])?#([^"'&)]+)/g)].map((m) => m[1])
      expect(refs.length).toBeGreaterThan(0)
      for (const ref of refs) expect(fairy.querySelector(`[id="${ref}"]`)).not.toBeNull()
    }
  })

  test('interactive 时指针移上来和点击都会抖动，不加时不会', async () => {
    const screen = await mount(ZFairy)
    $('.z-fairy').click()
    await frame()
    expect(shaking()).toBe(false)
    await screen.rerender({ interactive: true })
    $('.z-fairy').dispatchEvent(new MouseEvent('mouseenter'))
    await frame()
    expect(shaking()).toBe(true)
    await wait(300)
    expect(shaking()).toBe(false)
    $('.z-fairy').click()
    await frame()
    expect(shaking()).toBe(true)
  })

  test('simple 时没有光晕和光环，换神情也不抖动', async () => {
    const screen = await mount(ZFairy, { props: { simple: true } })
    expect(document.querySelectorAll('.z-fairy svg').length).toBe(1)
    await screen.rerender({ simple: true, state: 'thinking' })
    expect(shaking()).toBe(false)
    expect($('.z-fairy__lid')).not.toBeNull()
  })

  test('系统设置了减弱动效时停在当前神情，不抖动', async () => {
    await reduceMotion('reduce')
    const screen = await mount(ZFairy, { props: { interactive: true } })
    await screen.rerender({ interactive: true, state: 'thinking' })
    $('.z-fairy').click()
    await frame()
    expect(shaking()).toBe(false)
    expect($('.z-fairy').getAnimations({ subtree: true })).toEqual([])
    expect(new DOMMatrix(getComputedStyle($('.z-fairy__lid')).transform).f).toBeCloseTo(14.5)
  })

  test('隔几秒自己抖动一次，卸载后不留定时器', async () => {
    vi.useFakeTimers()
    const screen = await mount(ZFairy)
    let count = 0
    for (let t = 0; t < 8000; t += 50) {
      await vi.advanceTimersByTimeAsync(50)
      if (shaking()) count++
    }
    expect(count).toBeGreaterThan(0)
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    await screen.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  test('没有 label 时读屏软件跳过，有 label 时当图片读', async () => {
    const screen = await mount(ZFairy)
    expect($('.z-fairy').getAttribute('aria-hidden')).toBe('true')
    expect($('.z-fairy').hasAttribute('role')).toBe(false)
    await screen.rerender({ label: 'Fairy 正在思考', state: 'thinking' })
    expect($('.z-fairy').hasAttribute('aria-hidden')).toBe(false)
    expect($('.z-fairy').getAttribute('role')).toBe('img')
    expect($('.z-fairy').getAttribute('aria-label')).toBe('Fairy 正在思考')
    await expectNoA11yViolations()
  })
})
