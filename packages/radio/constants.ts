import type { InjectionKey, Ref } from 'vue'
import type { ZenlessSize } from '@src/types'

export type RadioMode = 'radio' | 'checkbox'
export type RadioShape = 'label' | 'button'
export type RadioValue = string | number | boolean
export type RadioGroupValue = RadioValue | RadioValue[]

export interface RadioGroupContext {
  name: string
  modelValue: Ref<RadioGroupValue | undefined>
  props: {
    disabled: boolean
    size?: ZenlessSize
    min?: number
    max?: number
    mode: RadioMode
  }
  changeEvent: (value: RadioGroupValue | undefined) => void
}
export const radioGroupContextKey: InjectionKey<RadioGroupContext> = Symbol('radioGroupContextKey')

export const radioModes: readonly RadioMode[] = ['radio', 'checkbox']

export const radioShapes: readonly RadioShape[] = ['label', 'button']
