import { describe, test, expect } from 'vitest'
import { defineComponent, h, ref, KeepAlive, Transition, nextTick } from 'vue'
import { ZModal, useMessage } from 'zui'
import { page, userEvent } from 'vitest/browser'
import { mount, wait, expectNoA11yViolations, active } from './helpers'
import ModalDemo from './fixtures/ModalDemo.vue'
import ModalPropsDemo from './fixtures/ModalPropsDemo.vue'
import StackDemo from './fixtures/StackDemo.vue'

const openModal = async () => {
  const screen = await mount(ModalDemo)
  await screen.getByRole('button', { name: '打开弹窗' }).click()
  const dialog = page.getByRole('dialog', { name: '确认操作' })
  await expect.element(dialog).toBeVisible()
  return { screen, dialog }
}

describe('ZModal', () => {
  test('打开后是带标题的模态对话框，焦点移进弹窗', async () => {
    const { dialog } = await openModal()
    expect(dialog.element().tagName).toBe('DIALOG')
    expect(dialog.element().matches(':modal')).toBe(true)
    expect(dialog.element().querySelector('[role="dialog"]')).toBe(null)
    expect(dialog.element().contains(active())).toBe(true)
  })

  test('Tab 到不了弹窗后面的页面（showModal 让背后整页 inert）', async () => {
    const { screen, dialog } = await openModal()
    const outside = (el) => el && el !== document.body && !dialog.element().closest('dialog').contains(el)
    for (let i = 0; i < 8; i++) {
      await userEvent.keyboard('{Tab}')
      expect(outside(active())).toBe(false)
    }
    for (let i = 0; i < 8; i++) {
      await userEvent.keyboard('{Shift>}{Tab}{/Shift}')
      expect(outside(active())).toBe(false)
    }
    expect(screen.getByRole('button', { name: '打开弹窗' }).element().matches(':is(:root *):not(dialog *)')).toBe(true)
  })

  test('后打开的弹窗叠在上面；关掉它焦点回到下面那层，下面那层还开着', async () => {
    const screen = await mount(StackDemo)
    await screen.getByRole('button', { name: '打开第一层' }).click()
    const first = page.getByRole('dialog', { name: '第一层' })
    await expect.element(first).toBeVisible()
    await first.getByRole('button', { name: '打开第二层' }).click()
    const second = page.getByRole('dialog', { name: '第二层' })
    await expect.element(second).toBeVisible()
    await wait(300)
    const hit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2)
    expect(second.element().contains(hit)).toBe(true)
    expect(first.getByRole('button', { name: '打开第二层' }).element().closest('dialog').matches(':modal')).toBe(true)
    await userEvent.keyboard('{Escape}')
    await expect.element(second).not.toBeInTheDocument()
    await wait(400)
    await expect.element(first).toBeVisible()
    expect(active()).toBe(first.getByRole('button', { name: '打开第二层' }).element())
  })

  test('弹窗开着时弹出的提示条挂进弹窗、盖在弹窗上面；弹窗打开前就在的提示条也会挪上来', async () => {
    const screen = await mount(StackDemo)
    await screen.getByRole('button', { name: '提示' }).click()
    await screen.getByRole('button', { name: '打开第一层' }).click()
    const first = page.getByRole('dialog', { name: '第一层' })
    await expect.element(first).toBeVisible()
    await wait(300)
    const dialogEl = first.element().closest('dialog')
    const early = document.querySelector('.z-message')
    expect(dialogEl.contains(early)).toBe(true)
    expect(early.matches(':popover-open')).toBe(true)
    const r = early.getBoundingClientRect()
    expect(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('.z-message')).toBe(early)
    await userEvent.keyboard('{Escape}')
    await wait(400)
    expect(document.body.contains(early) && !dialogEl.contains(early)).toBe(true)
    expect(early.matches(':popover-open')).toBe(true)
    early.remove()
  })

  test('Esc 关闭弹窗，焦点回到打开它的按钮', async () => {
    const { screen, dialog } = await openModal()
    await userEvent.keyboard('{Escape}')
    await expect.element(dialog).not.toBeInTheDocument()
    await expect.element(screen.getByTestId('closed')).toHaveTextContent('1')
    await wait(50)
    expect(active()).toBe(screen.getByRole('button', { name: '打开弹窗' }).element())
  })

  test('关闭键可以用键盘按', async () => {
    const { dialog } = await openModal()
    const close = dialog.getByRole('button', { name: '关闭' })
    close.element().focus()
    await userEvent.keyboard('{Enter}')
    await expect.element(dialog).not.toBeInTheDocument()
  })

  test('放在 KeepAlive 里：切走再切回来，还是模态，背后的页面点不到；切走时解开滚动锁', async () => {
    const current = ref('a')
    const Entry = defineComponent({
      props: { name: String },
      setup: (props) => () => h(ZModal, { modelValue: true, title: props.name }, () => h('p', props.name))
    })
    const Other = defineComponent({ setup: () => () => h('p', '别的页面') })
    const Host = defineComponent({
      setup: () => () => h('div', [
        h('button', { type: 'button' }, '背后的按钮'),
        h(KeepAlive, null, [current.value === 'a' ? h(Entry, { key: 'a', name: '缓存的弹窗' }) : h(Other, { key: 'b' })])
      ])
    })
    const screen = await mount(Host)
    const dialog = page.getByRole('dialog', { name: '缓存的弹窗' })
    await expect.element(dialog).toBeVisible()
    const el = dialog.element()
    expect(el.matches(':modal')).toBe(true)
    current.value = 'b'
    await nextTick()
    await wait(50)
    expect(el.open).toBe(false)
    expect(document.body.style.overflow).not.toBe('hidden')
    current.value = 'a'
    await nextTick()
    await wait(100)
    expect(el.isConnected).toBe(true)
    expect(el.matches(':modal')).toBe(true)
    expect(document.body.style.overflow).toBe('hidden')
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent === '背后的按钮')
    const r = btn.getBoundingClientRect()
    expect(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)).not.toBe(btn)
    screen.unmount()
  })

  test('外层 Transition 包着 KeepAlive（像站点的委托详情）：关闭时先播完退场动画，再退出顶层', async () => {
    const active = ref('')
    const Entry = defineComponent({
      props: { name: String },
      setup: (props) => () => h('div', [h(ZModal, { modelValue: active.value === props.name, title: props.name }, () => h('p', props.name))])
    })
    const Host = defineComponent({
      setup: () => () => h(Transition, { name: 'outer' }, () => h(KeepAlive, null, [active.value ? h(Entry, { key: active.value, name: '带外层过渡的弹窗' }) : null]))
    })
    const style = document.createElement('style')
    style.textContent = '.outer-leave-active { transition: opacity 200ms; } .outer-leave-to { opacity: 0.99; }'
    document.head.appendChild(style)
    const screen = await mount(defineComponent({
      setup: () => () => h(Host)
    }))
    active.value = '带外层过渡的弹窗'
    const dialog = page.getByRole('dialog', { name: '带外层过渡的弹窗' })
    await expect.element(dialog).toBeVisible()
    const el = dialog.element()
    await wait(300)
    active.value = ''
    await nextTick()
    await wait(80)
    expect(el.isConnected).toBe(true)
    expect(el.open).toBe(true)
    expect(el.getAnimations({ subtree: true }).length).toBeGreaterThan(0)
    await wait(500)
    expect(el.open).toBe(false)
    expect(document.body.style.overflow).not.toBe('hidden')
    screen.unmount()
    style.remove()
  })

  test('弹窗开着被 v-if 直接卸载时，里面刚弹出的提示条挪到外面，不跟着消失', async () => {
    const show = ref(true)
    let message
    const Host = defineComponent({
      setup() {
        message = useMessage()
        return () => h('div', [show.value ? h(ZModal, { modelValue: true, title: '要卸载的弹窗' }, () => h('p', '内容')) : null])
      }
    })
    const screen = await mount(Host)
    await expect.element(page.getByRole('dialog', { name: '要卸载的弹窗' })).toBeVisible()
    message('卸载前弹出的提示')
    const toast = [...document.querySelectorAll('.z-message')].find((m) => m.textContent.includes('卸载前弹出的提示'))
    expect(toast.closest('dialog')).not.toBe(null)
    show.value = false
    await nextTick()
    await wait(50)
    expect(toast.isConnected).toBe(true)
    expect(toast.closest('dialog')).toBe(null)
    expect(toast.matches(':popover-open')).toBe(true)
    toast.remove()
    screen.unmount()
  })

  test('打开状态没有 axe 检出的无障碍问题', async () => {
    await openModal()
    await wait(400)
    await expectNoA11yViolations()
  })
})

describe('ZModal 属性', () => {
  const openWith = async (attrs = {}) => {
    const screen = await mount(ModalPropsDemo, { attrs })
    await screen.getByRole('button', { name: '打开弹窗' }).click()
    const dialog = page.getByRole('dialog', { name: '编辑资料' })
    await expect.element(dialog).toBeVisible()
    return { screen, dialog }
  }

  test('取消、确认按钮只发事件，不自己关闭弹窗', async () => {
    const { screen, dialog } = await openWith()
    await dialog.getByRole('button', { name: '取消' }).click()
    await dialog.getByRole('button', { name: '确认' }).click()
    await expect.element(screen.getByTestId('log')).toHaveTextContent('cancel|confirm')
    await expect.element(dialog).toBeVisible()
  })

  test('show-footer 为 false 时没有按钮区', async () => {
    const { dialog } = await openWith({ showFooter: false })
    expect(dialog.element().querySelector('.z-modal__footer')).toBe(null)
  })

  test('closable 和 mask-closable 都关掉时，Esc 不关闭弹窗', async () => {
    const { screen, dialog } = await openWith({ closable: false, maskClosable: false })
    await userEvent.keyboard('{Escape}')
    await wait(300)
    await expect.element(dialog).toBeVisible()
    expect(screen.getByTestId('log').element().textContent).toBe('')
  })

  test('width 传数字按 px 计算', async () => {
    const { dialog } = await openWith({ width: 420 })
    const wrap = dialog.element().querySelector('.z-modal__wrap')
    expect(wrap.style.width).toBe('420px')
  })
})
