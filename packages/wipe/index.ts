import { createVNode, render } from 'vue'
import type { WipeFn, WipeOptions } from '@src/types'
import { overlayHost } from '@src/utils/popover'
import Wipe from './wipe.vue'

type WipeExposed = { reveal: () => void }

const runWipe = (payload: string | WipeOptions = {}): Promise<void> => {
  if (typeof document === 'undefined') return Promise.resolve()
  const { onCovered, ...props } = typeof payload === 'string' ? { text: payload } : payload
  return new Promise((resolve, reject) => {
    const container = document.createElement('div')
    container.className = 'z-wipe-host'
    container.style.display = 'contents'
    ;(overlayHost() || document.body).appendChild(container)
    let failure: { error: unknown } | null = null
    const vnode = createVNode(Wipe, {
      ...props,
      onCovered: async () => {
        try {
          await onCovered?.()
        } catch (error) {
          failure = { error }
        }
        ;(vnode.component?.exposed as WipeExposed | null)?.reveal()
      },
      onDone: () => {
        render(null, container)
        container.remove()
        if (failure) reject(failure.error)
        else resolve()
      }
    })
    render(vnode, container)
  })
}

export const useWipe = (): WipeFn => runWipe
