import { reactive } from 'vue'
import { zhCn } from './locale/index'
import type { ZenlessContext, ZenlessInstallOptions } from '@src/types'

export const createZenlessContext = (opts: ZenlessInstallOptions = {}): ZenlessContext => {
  const ctx = reactive<ZenlessContext>({
    isBold: false,
    isItalic: true,
    locale: zhCn
  })
  if ('isBold' in opts) ctx.isBold = !!opts.isBold
  if ('isItalic' in opts) ctx.isItalic = !!opts.isItalic
  if ('locale' in opts && opts.locale) ctx.locale = opts.locale
  return ctx
}

export const defaultZenlessContext = createZenlessContext()

let lastInstalledContext: ZenlessContext | null = null
export const setLastInstalledContext = (ctx: ZenlessContext) => { lastInstalledContext = ctx }
export const getFallbackContext = (): ZenlessContext => lastInstalledContext ?? defaultZenlessContext
