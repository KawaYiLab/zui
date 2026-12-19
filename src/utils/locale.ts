import { zhCn } from 'zui/locale/index'
import type { ZenlessContext } from '@src/types'

const pick = (data: unknown, path: string): string | undefined => {
  const value = path.split('.').reduce<unknown>(
    (acc, key) => (acc == null ? acc : (acc as Record<string, unknown>)[key]),
    data
  )
  return typeof value === 'string' ? value : undefined
}

export const translate = (zenless: Partial<ZenlessContext> | null | undefined, path: string): string =>
  pick(zenless?.locale?.data, path) ?? pick(zhCn.data, path) ?? ''
