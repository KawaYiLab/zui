import { useId } from 'vue'

let _uniqueId = 0
export const generateId = (): number => {
  return ++_uniqueId
}

export const useZId = (prefix: string): string => `${prefix}-${useId()}`

export const isValidValue = <T>(value: T): value is NonNullable<T> => {
  return value !== undefined && value !== null && !Number.isNaN(value)
}

export const prefixNumber = (n: number | string): string => `${n}`[1] ? `${n}` : `0${n}`

export const toCssLength = (value: number | string): string =>
  (typeof value === 'number' || /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value)

export const oneOf = <T extends string>(list: readonly T[]) =>
  (value: unknown): boolean => typeof value === 'string' && (list as readonly string[]).includes(value)
