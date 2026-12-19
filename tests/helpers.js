import axe from 'axe-core'
import { expect } from 'vitest'
import { render, config } from 'vitest-browser-vue'
import ZenlessUI from 'zui'

config.global.stubs = { ...config.global.stubs, transition: false, 'transition-group': false }

export const mount = (component, options = {}) => render(component, {
  ...options,
  global: { plugins: [ZenlessUI], ...options.global }
})

export const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function expectNoA11yViolations(context = document.body) {
  const result = await axe.run(context, {
    rules: {
      'color-contrast': { enabled: false },
      region: { enabled: false }
    }
  })
  const report = result.violations.map((v) => `${v.id}（${v.help}）: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
  expect(report).toEqual([])
}

export const active = () => document.activeElement
