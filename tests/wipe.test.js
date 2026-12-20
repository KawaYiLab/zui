import { describe, test, expect, afterEach } from 'vitest'
import { useWipe } from 'zui'
import { mount, wait, expectNoA11yViolations } from './helpers'
import WipeModalDemo from './fixtures/WipeModalDemo.vue'

const overlay = () => document.querySelector('.z-wipe')
const center = () => document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 4)

afterEach(async () => {
  for (let i = 0; i < 20 && overlay(); i++) await wait(100)
})

describe('useWipe', () => {
  test('盖满时调用 onCovered，揭开后 resolve 并从页面移除；转场层在顶层、不进无障碍树', async () => {
    const wipe = useWipe()
    const t0 = performance.now()
    let coveredAt = 0
    let calls = 0
    const run = wipe({
      text: 'SPECIAL EVENT',
      onCovered: () => {
        calls++
        coveredAt = performance.now() - t0
      }
    })
    await wait(50)
    const el = overlay()
    expect(el).not.toBe(null)
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.matches(':popover-open')).toBe(true)
    expect(el.querySelector('.z-wipe__text').textContent).toBe('SPECIAL EVENT')
    await expectNoA11yViolations()
    await run
    const total = performance.now() - t0
    expect(calls).toBe(1)
    expect(coveredAt).toBeGreaterThan(700)
    expect(coveredAt).toBeLessThan(1100)
    expect(total).toBeGreaterThan(880)
    expect(total).toBeLessThan(1500)
    expect(overlay()).toBe(null)
  })

  test('onCovered 返回 Promise 时停在盖满状态，等它完成再揭开', async () => {
    const wipe = useWipe()
    let release
    let covered = false
    let done = false
    const run = wipe({
      onCovered: () => new Promise((resolve) => {
        covered = true
        release = resolve
      })
    }).then(() => { done = true })
    for (let i = 0; i < 30 && !covered; i++) await wait(50)
    expect(covered).toBe(true)
    await wait(400)
    expect(done).toBe(false)
    expect(overlay().contains(center())).toBe(true)
    release()
    await run
    expect(overlay()).toBe(null)
  })

  test('onCovered 出错时照常揭开并移除，之后 reject 这个错误', async () => {
    const wipe = useWipe()
    const error = new Error('swap failed')
    await expect(wipe({ onCovered: () => { throw error } })).rejects.toBe(error)
    expect(overlay()).toBe(null)
  })

  test('传字符串等于只传 text；不传 text 时只有横带', async () => {
    const wipe = useWipe()
    const a = wipe('NEXT PAGE')
    await wait(50)
    expect(overlay().querySelector('.z-wipe__text').textContent).toBe('NEXT PAGE')
    await a
    const b = wipe()
    await wait(50)
    expect(overlay().querySelector('.z-wipe__text')).toBe(null)
    expect(overlay().querySelector('.z-wipe__bar')).not.toBe(null)
    await b
  })

  test('color 是第一层的颜色，第二、三层压暗到 50%、25%', async () => {
    const wipe = useWipe()
    const run = wipe({ color: '#c08040' })
    await wait(50)
    const bg = (n) => getComputedStyle(overlay().querySelector(`.z-wipe__layer--${n}`)).backgroundColor
    const rgb = (value) => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 1
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = value
      ctx.fillRect(0, 0, 1, 1)
      return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3))
    }
    expect(rgb(bg(1))).toEqual([192, 128, 64])
    expect(rgb(bg(2))).toEqual([96, 64, 32])
    expect(rgb(bg(3))).toEqual([48, 32, 16])
    await run
  })

  test('盖得住开着的模态弹窗；onCovered 里关掉弹窗，转场挪到下一层继续播完', async () => {
    await mount(WipeModalDemo)
    document.querySelector('button.open').click()
    await wait(400)
    const dialog = document.querySelector('dialog[open]')
    expect(dialog).not.toBe(null)
    const wipe = useWipe()
    let release
    const run = wipe({ onCovered: () => new Promise((resolve) => { release = resolve }) })
    for (let i = 0; i < 30 && !release; i++) await wait(50)
    expect(overlay().contains(center())).toBe(true)
    document.querySelector('button.close').click()
    await wait(600)
    expect(document.querySelector('dialog[open]')).toBe(null)
    expect(overlay().matches(':popover-open')).toBe(true)
    expect(overlay().contains(center())).toBe(true)
    release()
    await run
    expect(overlay()).toBe(null)
  })

  test('onCovered 里打开弹窗，转场仍盖在弹窗上面', async () => {
    await mount(WipeModalDemo)
    const wipe = useWipe()
    let release
    const run = wipe({
      onCovered: () => new Promise((resolve) => {
        document.querySelector('button.open').click()
        release = resolve
      })
    })
    for (let i = 0; i < 30 && !release; i++) await wait(50)
    await wait(400)
    expect(document.querySelector('dialog[open]')).not.toBe(null)
    expect(overlay().contains(center())).toBe(true)
    release()
    await run
    expect(overlay()).toBe(null)
    document.querySelector('button.close').click()
    await wait(600)
  })
})
