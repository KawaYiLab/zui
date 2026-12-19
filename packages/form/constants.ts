import type { ComputedRef, InjectionKey, Ref } from 'vue'

export type FormLabelPosition = 'left' | 'right' | 'top'
export const formLabelPositions: readonly FormLabelPosition[] = ['left', 'right', 'top']

export interface FormContext {
  props: {
    inline: boolean
    labelWidth?: string | number
    labelPosition?: FormLabelPosition
  }
}
export const formContextKey: InjectionKey<FormContext> = Symbol('formContextKey')

export interface FormItemContext {
  claimId: (ownId?: string) => string | undefined
  describedBy: ComputedRef<string | undefined>
  invalid: Ref<boolean> | ComputedRef<boolean>
}
export const formItemContextKey: InjectionKey<FormItemContext> = Symbol('formItemContextKey')
